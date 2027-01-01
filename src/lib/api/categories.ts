import { nextServer } from './api';
import { Category } from '@/types/category';

export interface CategoriesResponse {
  categories: Category[];
}

export const getCategories = async (): Promise<CategoriesResponse> => {
  const response = await nextServer.get<CategoriesResponse>('/categories');
  return response.data;
};