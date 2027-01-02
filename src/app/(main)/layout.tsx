
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import styles from './layout.module.css';

type MainLayoutProps = {
  children: React.ReactNode;
};

export default async function MainLayout({ children }: MainLayoutProps) {
  return (
    <Section className={styles.section} id='articles'>
      <Container className={styles.container}>
        {children}
      </Container>
    </Section>
  );
}
