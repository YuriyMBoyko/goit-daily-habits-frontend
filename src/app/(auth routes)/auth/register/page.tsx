import type { Metadata } from 'next';
import { SITE_LOGO_STR } from '@/consts/consts';
import RegistrationForm from "@/components/auth/RegistrationForm/RegistrationForm";

export const metadata: Metadata = {
  title: `${SITE_LOGO_STR} | Реєстрація`,
  description: 'Сторінка реєстрації користувача',
};

export default function RegisterPage() {
  return (
    <RegistrationForm />
  );
}
