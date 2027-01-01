import type { Metadata } from 'next';
import PageTitle from '@/components/common/PageTitle/PageTitle';
import ArticlesView from './ArticlesView';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Статті | Щоденці',
  description:
    'Усі статті про корисні звички, продуктивність, здоров’я та баланс у Щоденцях.',
};

export default function ArticlesPage() {
  return (
    <div className={styles.content}>
      <PageTitle className={styles.title}>
        Статті
      </PageTitle>
      <ArticlesView />
    </div>
  );
}