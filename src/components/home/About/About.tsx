import Section from '@/components/layout/Section/Section';
import Container from '@/components/layout/Container/Container';
import css from './About.module.css';

interface BenefitItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

const BENEFITS: BenefitItem[] = [
  {
    id: 'small-steps',
    icon: 'steps',
    title: 'Маленькі кроки щодня',
    description:
      'Ми показуємо, як прості дії — від ранкового запису в нотатнику до 10-хвилинної прогулянки — можуть змінювати життя.',
  },
  {
    id: 'stress-free-balance',
    icon: 'balance',
    title: 'Баланс без стресу',
    description:
      'Жодних виснажливих порад. Лише корисні практики, які легко вплітаються у твій ритм і справді працюють.',
  },
];

export default function About() {
  return (
    <Section className={css.section_about} id='about'>
      <Container className={css.container_about}>
        <div className='container_content'>
          <h2 className={css.title}>Чому варто читати “Щоденці”?</h2>

          <div className={css.content}>
            <p className={css.intro}>
              У світі, де все крутиться надто швидко, важливо мати прості
              орієнтири. “Щоденці” допоможуть зосередитися на головному: звичках,
              що формують баланс, ефективність і внутрішню гармонію.
            </p>

            <ul className={css.benefitsList}>
              {BENEFITS.map((item) => (
                <li key={item.id} className={css.benefitItem}>
                  <svg className={css.benefitIcon} aria-hidden="true">
                    <use href={`/icons.svg#${item.icon}`} />
                  </svg>

                  <h3 className={css.benefitTitle}>{item.title}</h3>
                  <p className={css.benefitDescription}>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
