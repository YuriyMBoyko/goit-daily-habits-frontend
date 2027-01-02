import PageTitle from '@/components/common/PageTitle/PageTitle';
import { SITE_LOGO_STR } from '@/consts/consts';
import AuthorList from '@/components/authors/AuthorList/AuthorList';
import styles from './page.module.css';

export const metadata = {
  title: 'Щоденці | Daily Habits',
  description: 'Познайомтеся з авторами спільноти Щоденці.',
};

export default function AuthorsPage() {
  return (
    <div className={styles.content}>
      <PageTitle className={styles.title}>
        {SITE_LOGO_STR}
      </PageTitle>
      <AuthorList />
    </div>
  );
}