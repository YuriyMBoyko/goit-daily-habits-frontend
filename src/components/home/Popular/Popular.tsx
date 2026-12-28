import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import css from './Popular.module.css';

export default function Popular() {
  return (
    <Section className={css.section_popular} id='popular'>
      <Container className={css.container_popular}>Popular</Container>
    </Section>
  );
}