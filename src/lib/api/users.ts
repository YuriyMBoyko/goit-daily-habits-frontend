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

export const getUserProfile = async (userId: string) => {
  const response = await nextServer.get(`/users/${userId}`);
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
