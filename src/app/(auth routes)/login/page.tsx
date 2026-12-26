import type { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm/LoginForm';


export const metadata: Metadata = {
  title: 'Вхід | Daily Habits',
  description: 'Сторінка авторизації користувача',
};

export default function LoginPage() {
  return (
    <main>
      <LoginForm />
    </main>
  );
}
