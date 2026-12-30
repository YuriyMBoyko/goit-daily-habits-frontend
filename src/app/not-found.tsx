import Button from '@/components/ui/Button/Button';
import Container from '@/components/layout/Container/Container';
import Section from '@/components/layout/Section/Section';
import PageTitle from '@/components/common/PageTitle/PageTitle';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <div className={styles.title_wrapper}>
            <PageTitle className={styles.title}>404</PageTitle>
            <h2 className={styles.title}>Сторінку не знайдено</h2>
            <p className={styles.description}>
              Схоже, ця сторінка не існує або була видалена.
            </p>
          </div>
          <Button buttonStyle="primary" href="/">
            На головну
          </Button>
        </div>
      </Container>
    </Section>
  );
}