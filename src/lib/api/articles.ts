import { nextServer } from './api';
import { Article } from '@/types/article';

export interface GetArticlesParams {
  page?: number;
  perPage?: number;
  category?: string;
  popular?: boolean;
  ownerId?: string;
}

export interface ArticlesResponse {
  page: number;
  perPage: number;
  totalArticles: number;
  totalPages: number;
  articles: Article[];
}

export interface GetRecommendedArticlesParams {
  categoryId?: string;
  articleId?: string;
}

interface SavedArticlesResponse {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  data: Article[];
}

export interface profileTabs {
  tab: 'saved-article' | 'my-posted-article';
}

export async function getArticles(
  params: GetArticlesParams = {},
): Promise<ArticlesResponse> {
  const { popular, ...restParams } = params;

  const { data } = await nextServer.get<ArticlesResponse>('/articles', {
    params: {
      ...restParams,
      ...(popular && { type: 'popular' }),
    }
  });
  
  return data;
}

export async function getArticleById(articleId: string) {
  const { data } = await nextServer.get(`/stories/${articleId}`);
  return data;
}

export async function getRecommendedArticles(params: GetRecommendedArticlesParams) {
  if (params.categoryId?.trim() !== '') {
    const { data } = await nextServer.get(`/categories/${params.categoryId}/recommended`);
    return data;
  }

  if (params.articleId?.trim() !== '') {
    const { data } = await nextServer.get(`/articles/${params.articleId}/recommended`);
    return data;
  }

  return null;
}

export async function createStory(payload: Record<string, unknown>) {
  const { data } = await nextServer.post('/articles', payload);
  return data;
}

export async function getMySavedArticles(config: {
  perPage: number;
  page: number;
}): Promise<ArticlesResponse> {
  const { data } = await nextServer.get<SavedArticlesResponse>(
    '/users/me/saved-articles',
    { params: config },
  );

  return {
    page: data.page,
    perPage: data.perPage,
    totalArticles: data.totalItems,
    totalPages: data.totalPages,
    articles: data.data,
  };
}

export async function getMyPostedArticles(config: {
  perPage: number;
  page: number;
}): Promise<ArticlesResponse> {
  const { data } = await nextServer.get<ArticlesResponse>('/users/me/articles', {
    params: config,
  });

  return data;
}