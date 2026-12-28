import { useContext, useId } from 'react';
import { QueryClientContext } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import toast from 'react-hot-toast';
import { create } from 'zustand';
import { getCurrentUser, removeSavedArticle, saveArticle } from '@/lib/api/users';
import { useAuthStore } from '@/lib/store/authStore';

// A request can outlive the page. Keep only its status, never a second saved list.
type RequestStatus = 'pending' | 'verify';
const useRequests = create<Partial<Record<string, RequestStatus>>>(() => ({}));

function articleIdOf(entry: unknown) {
  const id = entry && typeof entry === 'object' && '_id' in entry ? entry._id : entry;
  return typeof id === 'string' && /^[a-f\d]{24}$/i.test(id) ? id : null;
}

function savedIds(profile: unknown, userId: string): string[] | null {
  if (
    typeof userId !== 'string' ||
    !userId.trim() ||
    !profile ||
    typeof profile !== 'object' ||
    !('_id' in profile) ||
    profile._id !== userId ||
    !('savedArticles' in profile) ||
    !Array.isArray(profile.savedArticles)
  ) {
    return null;
  }

  const ids: string[] = [];
  for (const entry of profile.savedArticles) {
    const id = articleIdOf(entry);
    if (!id) return null;
    ids.push(id);
  }
  return ids;
}

function errorMessage(error: unknown) {
  if (isAxiosError<{ message?: unknown }>(error) && error.response) {
    const { status, data } = error.response;
    const message = data?.message;
    if (
      status >= 400 && status < 500 &&
      typeof message === 'string' && message.trim() &&
      message.length <= 200 && !/[<>\r\n]/.test(message)
    ) {
      return message;
    }
  }
  return 'Не вдалося оновити збережені статті. Спробуйте ще раз.';
}

export function useArticleSave(articleId: string, onGuestSave: () => void) {
  const user = useAuthStore(state => state.isAuthenticated ? state.user : null);
  const toasterId = `${useId()}:${user?._id}`;
  const queryClient = useContext(QueryClientContext);
  const key = `${user?._id}:${articleId}`;
  const status = useRequests(state => state[key]);
  const ids = user && savedIds(user, user._id);
  const saved = ids?.includes(articleId) ?? false;
  const verify = Boolean(user && (!ids || status === 'verify'));

  async function toggle() {
    if (!user) {
      onGuestSave();
      return;
    }
    if (useRequests.getState()[key] !== status || status === 'pending') return;
    if (useAuthStore.getState().user !== user) return;

    useRequests.setState({ [key]: 'pending' });
    let sessionChanged = false;
    const unsubscribe = useAuthStore.subscribe(state => {
      if (!state.isAuthenticated || state.user?._id !== user._id) {
        sessionChanged = true;
      }
    });

    let needsCheck = true;
    let reading = verify;
    const notify = (message: string) =>
      toast.error(message, { toasterId, id: key });

    try {
      // After an uncertain result the next click only reads, never retries a write.
      if (!verify) {
        const mutate = saved ? removeSavedArticle : saveArticle;
        await mutate(articleId);
        if (sessionChanged) return;
        reading = true;
      }

      const confirmed = savedIds(await getCurrentUser(), user._id);
      if (sessionChanged) return;
      if (!confirmed) throw new Error('Invalid profile');

      const { user: current, setUser } = useAuthStore.getState();
      if (!current) return;
      const isSaved = confirmed.includes(articleId);
      // Preserve concurrent changes to other articles. Repair an invalid list
      // only from a complete, validated profile for this session.
      const currentIds = savedIds(current, user._id);
      if (!currentIds) {
        setUser({ ...current, savedArticles: confirmed });
      } else if (currentIds.includes(articleId) !== isSaved) {
        const savedArticles = isSaved
          ? [...current.savedArticles, articleId]
          : current.savedArticles.filter(item => articleIdOf(item) !== articleId);
        setUser({ ...current, savedArticles });
      }
      needsCheck = false;
      if (!verify && isSaved === saved) {
        notify('Сервер не підтвердив зміну. Стан статті залишився без змін.');
      } else {
        toast.dismiss(key, toasterId);
      }

      // Optional until the app provides a shared client and query keys.
      void queryClient?.invalidateQueries({ queryKey: ['savedArticles', user._id] });
      void queryClient?.invalidateQueries({ queryKey: ['currentUser', user._id] });
    } catch (error) {
      if (sessionChanged) return;
      if (!reading && isAxiosError(error) && error.response) {
        const { status } = error.response;
        needsCheck = status < 400 || status >= 500 || status === 408;
      }
      notify(needsCheck
        ? 'Не вдалося підтвердити стан статті. Натисніть «Перевірити стан».'
        : errorMessage(error));
    } finally {
      unsubscribe();
      const requests = { ...useRequests.getState() };
      if (needsCheck) requests[key] = 'verify';
      else delete requests[key];
      useRequests.setState(requests, true);
    }
  }

  return { saved, pending: status === 'pending', verify, toggle, toasterId };
}
