import Container from '@/components/layout/Container/Container';
import css from './layout.module.css';

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default async function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <section className={css.section} data-bg='auth'>
      <Container className={css.auth_container}>
        {children}
      </Container>
    </section>
  );
}
