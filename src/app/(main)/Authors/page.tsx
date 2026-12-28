import css from './page.module.css';
import AuthorsList from '@/components/AuthorsList/AuthorsList';

export const metadata = {
  title: 'Щоденці | Daily Habits',
  description: 'Познайомтеся з авторами спільноти Щоденці.',
};

export default function AuthorsPage() {
  return (
    <main className={css.container}>
      <h1 className={css.title}>Щоденці</h1>

      <AuthorsList />
    </main>
  );
}