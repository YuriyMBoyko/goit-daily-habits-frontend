'use client';

import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import Loader from '@/components/ui/Loader/Loader';
import { useUsers } from '@/lib/hooks/useUsers';
import AuthorCard from '@/components/authors/AuthorCard/AuthorCard';
import Button from '@/components/ui/Button/Button';
import styles from './OurAuthors.module.css';

const USERS_PER_PAGE_MAX = 4;
const USERS_PER_PAGE_MIN = 3;

export default function OurAuthors() {
  const { data, isPending, isError, error } = useUsers(USERS_PER_PAGE_MAX)

  if (isError) {
    const errorMessage = (
      isAxiosError(error) 
      ? (error.response?.data?.message || error.response?.data?.error || error.message)
      : error.message
    ) || "Помилка завантаження користувачів"
    
    toast.error(errorMessage, { id: 'users-error' });
  }

  const users = data?.pages.flatMap((page) => (Array.isArray(page?.users) ? page.users : [])) ?? [];

  const visibleAuthors = users.slice(0, USERS_PER_PAGE_MAX);

  return (
    <Section className={styles.section_our_authors} id="authors">
      <Container className={styles.container_our_authors}>
        <div className={styles.content_wrapper}>
          <h2 className={styles.title}>Наші Щоденці</h2>

          {(isPending || isError) ? (
            <Loader size='large' variant={isError ? 'error' : undefined}></Loader>
          ) : (
            <ul className={styles.list}>
              {visibleAuthors.map((author, index) => (
                <li key={author._id} className={styles.list_item} data-hidden-tablet={index >= USERS_PER_PAGE_MIN ? 'true' : undefined}>
                  <AuthorCard author={author} className={styles.author_card} />
                </li>
              ))}
            </ul>
          )}

          <div className={styles.all_btn_wrapper}>
            <Button
              buttonStyle='primary'
              href='/authors'
              className={styles.all_btn}
            >
              Переглянути всіх
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}