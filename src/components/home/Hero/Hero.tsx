import Section from "@/components/layout/Section/Section";
import Container from "@/components/layout/Container/Container";
import css from './Hero.module.css';

export default function Hero() {
  return (
    <Section className={css.section_hero} id='about'>
      <Container className={css.container_hero}>Hero</Container>
    </Section>
  );
}