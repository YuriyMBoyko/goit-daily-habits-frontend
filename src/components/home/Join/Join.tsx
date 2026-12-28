import Section from "@/components/layout/Section/Section";
import Container from '@/components/layout/Container/Container';
import JoinLink from './JoinLink';
import css from './Join.module.css';

export default function Join() {
  return (
    <Section className={css.section_join} id='join'>
      <Container className={css.container_join}>
        <div className={css.banner}>
          <div className={css.content}>
            <h2 className={css.title}>Ставай частиною спільноти корисних звичок</h2>
            <p className={css.description}>
              Приєднуйся до “Щоденців” — людей, які щодня роблять маленькі кроки до
              здоров’я, продуктивності та балансу. Ділися своїм досвідом і надихай
              інших на зміни.
            </p>
            <JoinLink />
          </div>
        </div>
      </Container>
    </Section>
  );
}
