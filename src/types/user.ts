import { Article } from '@/types/article'

export interface User {
  _id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  articlesAmount: number;
  savedArticles: (string | Article)[];
}