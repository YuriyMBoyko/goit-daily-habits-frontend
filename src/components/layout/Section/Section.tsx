import css from "./Section.module.css";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export default function Section({
  children,
  className = '',
  id,
}: SectionProps) {
  return (
    <section className={`${css.section} ${className}`} id={id}>
      {children}
    </section>
  );
}