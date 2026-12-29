import { nextServer } from './api';
import { User } from '@/types/user';

export interface GetUsersParams {
  page?: number;
  perPage?: number;
}

export interface UsersResponse {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  users: User[];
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

export const getSavedArticles = async () => {
  const response = await nextServer.get('/users/me/saved-articles');
  return response.data;
};

export const saveArticle = async (articleId: string) => {
  const response = await nextServer.post(`/users/me/saved-articles/${articleId}`);
  return response.data;
};

export const removeSavedArticle = async (articleId: string) => {
  const response = await nextServer.delete(`/users/me/saved-articles/${articleId}`);
  return response.data;
};

export const getUserProfile = async (userId: string): Promise<User> => {
  const response = await nextServer.get<unknown>(`/users/${userId}`);

  if (
    typeof response.data === 'object' &&
    response.data !== null &&
    'user' in response.data
  ) {
    return (response.data as { user: User }).user;
  }

  return response.data as User;
};

export const getAllUsers = async (
  params: GetUsersParams = {},
): Promise<UsersResponse> => {
  const response = await nextServer.get('/users/', { params });
  return response.data;
};
