'use client';

import { useEffect, useState } from 'react';
import type { Article } from '@/types/article';
import type { User } from '@/types/user';
import { getCurrentUserArticles, getSavedArticles } from '@/lib/api/users';
import AuthorInfo from '@/components/AuthorInfo/AuthorInfo';
import HabbitsArticles from '@/components/HabbitsArticles/HabbitsArticles';
import css from './ProfilePage.module.css';

type ProfileTab = 'saved' | 'own';

interface ProfilePageProps {
  user: User;
}

interface ArticlesResponse {
  articles?: Article[];
  data?: Article[];
  savedArticles?: Article[];
}

function getArticles(response: ArticlesResponse | Article[]): Article[] {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response.articles)) return response.articles;
  if (Array.isArray(response.savedArticles)) return response.savedArticles;
  if (Array.isArray(response.data)) return response.data;
  return [];
}

export default function ProfilePage({ user }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('saved');
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const loadArticles = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = activeTab === 'saved'
          ? await getSavedArticles()
          : await getCurrentUserArticles();

        if (!ignore) setArticles(getArticles(response));
      } catch {
        if (!ignore) {
          setArticles([]);
          setError('Не вдалося завантажити статті');
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    loadArticles();

    return () => {
      ignore = true;
    };
  }, [activeTab]);

  return (
    <div className={css.profilePage}>
      <AuthorInfo author={user} />

      <div className={css.tabs} role="tablist" aria-label="Статті користувача">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'saved'}
          className={`${css.tab} ${activeTab === 'saved' ? css.activeTab : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          Збережені статті
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'own'}
          className={`${css.tab} ${activeTab === 'own' ? css.activeTab : ''}`}
          onClick={() => setActiveTab('own')}
        >
          Мої статті
        </button>
      </div>

      {isLoading ? (
        <div className={css.loaderWrapper} role="status" aria-label="Завантаження">
          <span className={css.loader} aria-hidden="true" />
        </div>
      ) : error ? (
        <p className={css.message} role="alert">{error}</p>
      ) : (
        <HabbitsArticles articles={articles} />
      )}
    </div>
  );
}
