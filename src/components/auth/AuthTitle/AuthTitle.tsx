import css from './AuthTitle.module.css';

interface AuthTitleProps {
  title: string;
  subtitle: string;
}

export default function AuthTitle({ title, subtitle }: AuthTitleProps) {
  return (
    <div className={css.auth_title_wrapper}>
      <h2 className={css.auth_title}>{title}</h2>
      <p className={css.auth_subtitle}>{subtitle}</p>
    </div>
  )
}