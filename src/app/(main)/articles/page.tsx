import type { Metadata } from 'next';
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import PageTitle from '@/components/common/PageTitle/PageTitle';
import ArticlesView from './ArticlesView';
import styles from './page.module.css';
// import CategorisList from '@/components/CategoriesList/CategoriesList';
// import HabitsArticles from '@/components/HabitsArticles/HabitsArticles';

export const metadata: Metadata = {
  title: 'Статті | Щоденці',
  description:
    'Усі статті про корисні звички, продуктивність, здоров’я та баланс у Щоденцях.',
};

export default function ArticlesPage() {
  return (
    <Section className={styles.section} id='articles'>
      <Container className={styles.container}>
        <div className={styles.content}>
          <PageTitle className={styles.title}>
            Статті
          </PageTitle>
          <ArticlesView />
        </div>
      </Container>
    </Section>
  );
}