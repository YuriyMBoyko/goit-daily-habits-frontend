import type { Metadata } from 'next';
import { SITE_LOGO_STR } from '@/consts/consts';
import LoginForm from '@/components/auth/LoginForm/LoginForm';

export const metadata: Metadata = {
  title: `${SITE_LOGO_STR} | Вхід`,
  description: 'Сторінка авторизації користувача',
};

export default function LoginPage() {
  return (
    <LoginForm />
  );
}
