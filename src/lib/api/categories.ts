import { nextServer } from './api';
import type { CategoriesResponse } from '@/types/category';

export const getCategories = async (): Promise<CategoriesResponse> => {
  const response = await nextServer.get<CategoriesResponse>('/categories');
  return response.data;
};
