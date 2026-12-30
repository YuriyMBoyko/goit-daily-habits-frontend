'use client';

//import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { isAxiosError } from 'axios';
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import Loader from '@/components/ui/Loader/Loader';
import { useUsers } from '@/lib/hooks/useUsers';
import AuthorCard from '@/components/common/AuthorCard/AuthorCard';
import Button from '@/components/ui/Button/Button';
import css from './OurAuthors.module.css';
import LoadMoreButton from '@/components/ui/LoadMoreButton/LoadMoreButton';

const USERS_PER_PAGE_MAX = 4;
const USERS_PER_PAGE_MIN = 3;

export default function OurAuthors() {
  const { data, isPending, isError, error } = useUsers(USERS_PER_PAGE_MAX)
/*
  const [visibleCount, setVisibleCount] = useState(USERS_PER_PAGE_MIN);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth >= 768 ? USERS_PER_PAGE_MAX : USERS_PER_PAGE_MIN);
    };

    updateVisibleCount();

    window.addEventListener('resize', updateVisibleCount);

    return () => {
      window.removeEventListener('resize', updateVisibleCount);
    }
  }, []);
*/
  if (isError) {
    const errorMessage = (
      isAxiosError(error) 
      ? (error.response?.data?.message || error.response?.data?.error || error.message)
      : error.message
    ) || "Помилка завантаження користувачів"
    
    toast.error(errorMessage, { id: 'users-error' });
  }

  const users = data?.pages.flatMap((page) => (Array.isArray(page?.users) ? page.users : [])) ?? [];

//  const visibleAuthors = users.slice(0, visibleCount);
  const visibleAuthors = users.slice(0, USERS_PER_PAGE_MAX);

  const handleClick = () => {

  }

  return (
    <Section className={css.section_our_authors} id="authors">
      <Container className={css.container_our_authors}>
        <div className={css.content_wrapper}>
          <h2 className={css.title}>Наші Щоденці</h2>

          <LoadMoreButton
            buttonStyle='primary'
            isLoading={true}
            hasMore={true}
            onClick={handleClick}
            loader={<Loader size='large'/>}
          />

          {(isPending || isError) ? (
            <Loader size='large' variant={isError ? 'error' : undefined}></Loader>
          ) : (
            <ul className={css.list}>
              {visibleAuthors.map((author, index) => (
                <li key={author._id} className={css.list_item} data-hidden-tablet={index >= USERS_PER_PAGE_MIN ? 'true' : undefined}>
                  <AuthorCard author={author} className={css.author_card} />
                </li>
              ))}
            </ul>
          )}

          <div className={css.all_btn_wrapper}>
            <Button
              buttonStyle='primary'
              href='/authors'
              className={css.all_btn}
            >
              Переглянути всіх
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
