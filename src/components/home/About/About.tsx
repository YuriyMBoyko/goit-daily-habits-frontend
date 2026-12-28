import Section from "@/components/layout/Section/Section";
import Container from "@/components/layout/Container/Container";
import css from './About.module.css';

export default function About() {
  return (
    <Section className={css.section_about} id='about'>
      <Container className={css.container_about}>About</Container>
    </Section>
  );
}