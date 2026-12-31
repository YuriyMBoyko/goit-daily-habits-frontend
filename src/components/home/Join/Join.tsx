'use client'

import Image from 'next/image';
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import { useAuthStore } from '@/lib/store/authStore';
import css from './Join.module.css';
import Button from '@/components/ui/Button/Button';

export default function Join() {
  const user = useAuthStore((state) => state.user);

  return (
    <Section className={css.section_join} id='join'>
      <Container className={css.container_join}>
        <div className={css.container_content}>
          {/* <Image
            className={css.background}
            src="/images/join-background.webp"
            alt=""
            sizes="(max-width: 767px) 335px, (max-width: 1439px) 704px, 1312px"
            fill
          /> */}
          <div className={css.content}>
            <div className={css.title_wrapper}>
              <h2 className={css.title}>Ставай частиною спільноти корисних звичок</h2>
              <p className={css.description}>
                Приєднуйся до “Щоденців” — людей, які щодня роблять маленькі кроки до
                здоров’я, продуктивності та балансу. Ділися своїм досвідом і надихай
                інших на зміни.
              </p>
            </div>

            <Button
              className={css.button}
              buttonStyle='primary'
              href={!user ? '/auth/register' : '/profile'}
            >
              Розпочати сьогодні
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
