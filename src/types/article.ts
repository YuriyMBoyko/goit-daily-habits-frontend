import { Category } from '@/types/category';

export interface Article {
  _id: string;
  img: string;
  title: string;
  article: string;
  category: string | Category;
  rate: number;
  ownerId: {
    _id: string,
    name: string
  };
  date: string;
  savesCount: number;
  isSaved: boolean;
  isAuthor: boolean;
}
