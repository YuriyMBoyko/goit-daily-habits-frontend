import axios from 'axios';
import toast from 'react-hot-toast';

const isDev = process.env.NODE_ENV === 'development';

export function getErrorMessage(error: unknown, defaultText: string): string {
  if (axios.isAxiosError(error)) {
    const serverMessage = error.response?.data?.message;
    if (serverMessage) return serverMessage;

    if (isDev) return `Axios Error (${error.response?.status ?? 'Network'}): ${error.message}`;
  }

  if (error instanceof Error) {
    return isDev ? error.message : 'Сталася непередбачувана помилка. Спробуйте пізніше.';
  }

  if (typeof error === 'string') {
    return error;
  }

  return defaultText ?? 'Щось пішло не так. Спробуйте ще раз.';
}

export function showErrorToast(error: unknown, defaultText?: string, toastId?: string) {
  const message = getErrorMessage(error, defaultText || '');
  
  toast.error(message, {
    id: toastId || message,
  });
}