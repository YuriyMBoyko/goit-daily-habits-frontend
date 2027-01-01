import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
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
    <Section className={styles.section_daily_habits} id='daily_habits'>
      <Container className={styles.container_daily_habits}>
        <div className={styles.content}>
          <PageTitle className={styles.title}>
            {SITE_LOGO_STR}
          </PageTitle>
          <AuthorList />
        </div>
      </Container>
    </Section>
  );
}