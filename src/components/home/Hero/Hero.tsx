import Image from 'next/image';
import Button from '@/components/ui/Button/Button';
import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import css from './Hero.module.css';

export default function Hero() {
  return (
    <Section className={css.section_hero} id='hero'>
      <Container className={css.container_hero}>
        <div className={css.container_content}>
          <div className={css.content}>
            <div className={css.intro}>
              <h1 className={css.title}>Маленькі кроки — великі зміни</h1>
              <p className={css.description}>
                “Щоденці” — це блог про корисні звички, баланс і продуктивність.
                Ми ділимося простими ідеями та практиками, які допоможуть тобі
                бути ефективнішим щодня без зайвого стресу
              </p>
            </div>

            <Button
              className={css.button}
              buttonStyle='primary'
              href='#join'
            >
              Доєднатися
            </Button>
          </div>

          <div className={css.image_wrapper}>
            <Image
              className={css.image}
              src='/images/hero.webp'
              alt='Жінка записує план корисних звичок у блокнот за столом'
              width={1024}
              height={1024}
              // sizes='(min-width: 1440px) 640px, (min-width: 768px) 336px, (min-width: 375px) 335px, calc(100vw - 40px)'
              sizes='(min-width: 1440px) 640px, (min-width: 768px) 336px, (min-width: 375px) 335px'
              preload
              fetchPriority='high'
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
