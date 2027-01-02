import { nextServer } from './api';
import { User } from '@/types/user';
import { Article } from '@/types/article';

export interface GetUsersParams {
  page?: number;
  perPage?: number;
}

export interface UsersResponse {
  page: number;
  perPage: number;
  totalUsers: number;
  totalPages: number;
  users: User[];
}

export interface UserProfilePagination {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  hasPrevPage?: boolean;
  hasNextPage?: boolean;
}

export interface UserProfileResponse extends User {
  articles: Article[];
  page: number;
  perPage: number;
  totalArticles: number;
  totalPages: number;
}

export const getCurrentUser = async () => {
  const response = await nextServer.get('/users/me');
  return response.data.user;
};

export const getCurrentUserArticles = async (
  params?: Record<string, string | number>,
) => {
  const response = await nextServer.get('/users/me/articles', { params });
  return response.data;
};

export const getSavedArticles = async (
  params?: Record<string, string | number>,
) => {
  const response = await nextServer.get('/users/me/saved-articles', { params });
  return response.data;
};

export const toggleArticleSaved = async (articleId: string, save: boolean) => {
  if (save) {
    addArticleToSaved(articleId);
  } else {
    removeArticleFromSaved(articleId);
  }
}

export const addArticleToSaved = async (articleId: string) => {
  const response = await nextServer.post(`/users/me/saved-articles/${articleId}`);
  return response.data;
};

export const removeArticleFromSaved = async (articleId: string) => {
  const response = await nextServer.delete(`/users/me/saved-articles/${articleId}`);
  return response.data;
};

export const getUserProfile = async (
  userId: string,
  params: GetUsersParams = {},
): Promise<UserProfileResponse> => {
  const response = await nextServer.get<UserProfileResponse>(`/users/${userId}`, {
    params,
  });
  return response.data;
};

export const getAllUsers = async (
  params: GetUsersParams = {},
): Promise<UsersResponse> => {
  const response = await nextServer.get('/users', { params });
  
  if (!Array.isArray(response.data?.users)) {
    throw new Error(response.data?.error || 'Некоректна відповідь сервера: відсутній список користувачів');
  }
  return response.data;
};
