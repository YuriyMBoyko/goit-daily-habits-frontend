import type { Metadata } from 'next';
import ArticlesPageClient from '@/components/articles/ArticlesPageClient/ArticlesPageClient';

export const metadata: Metadata = {
  title: 'Статті | Щоденці',
  description:
    'Усі статті про корисні звички, продуктивність, здоров’я та баланс у «Щоденцях».',
};

export default function ArticlesPage() {
  return <ArticlesPageClient />;
}
