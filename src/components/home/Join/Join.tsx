import Section from "@/components/layout/Section/Section";
import Container from "@/components/layout/Container/Container";
import css from './Join.module.css';

export default function Join() {
  return (
    <Section className={css.section_join} id='about'>
      <Container className={css.container_join}>Join</Container>
    </Section>
  );
}