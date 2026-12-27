import { nextServer } from './api';
import type { Article } from '@/types/article';

export interface GetArticlesParams {
  page?: number;
  perPage?: number;
  category?: string;
  type?: 'popular';
}

export interface ArticlesResponse {
  page: number;
  perPage: number;
  totalArticles?: number;
  totalItems?: number;
  totalPages: number;
  articles: Article[];
}

export const getArticles = async (
  params: GetArticlesParams = {},
): Promise<ArticlesResponse> => {
  const response = await nextServer.get<ArticlesResponse>('/articles', {
    params,
  });
  return response.data;
};
