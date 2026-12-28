import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import css from './OurAuthors.module.css';

export default function OurAuthors() {
  return (
    <Section className={css.section_our_authors} id='authors'>
      <Container className={css.container_our_authors}>Our Authors</Container>
    </Section>
  );
}