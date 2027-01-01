'use client';

import AuthTitle from '../AuthTitle/AuthTitle';
import FormInput from '@/components/ui/FormInput/FormInput';
import { RegisterPayload, registerUser } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/store/authStore';
import { useRouter } from 'next/navigation';
import * as Yup from 'yup';
import css from './RegistrationForm.module.css';
import { Formik, Form, FormikHelpers } from 'formik';
import toast from 'react-hot-toast';
import { isAxiosError, AxiosError } from 'axios';
import Link from 'next/link';
import Button from '@/components/ui/Button/Button';
import Loader from '@/components/ui/Loader/Loader';

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Iм'я має складатися щонайменше з 2 символів")
    .max(32, "Ім'я не може бути довшим за 32 символи")
    .required("Будь ласка, введіть дійсне ім'я."),
  email: Yup.string()
    .trim()
    .email("Будь ласка, введіть дійсну поштову адресу")
    .max(64, "Пошта не може бути довшою за 64 символи")
    .required("Будь ласка, введіть пошту"),
  password: Yup.string()
    .min(8, "Пароль має складатися з щонайменше 8 символів")
    .max(128, "Пароль не може бути довшим за 128 символів")
    .required("Будь ласка, введіть пароль"),
});

export default function RegistrationForm() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const initialValues: RegisterPayload = { name: '', email: '', password: '' };

  const handleSubmit = async (
    values: RegisterPayload,
    helpers: FormikHelpers<RegisterPayload>,
  ) => {
    try {
      const user = await registerUser(values);

      if (user) {
        setUser(user);
        toast.success('Ви успішно зареєструвались!');
        router.replace('/profile');
        router.refresh();
//        helpers.resetForm();
        return;
      }

      toast.error('Помилка реєстрації: перевірте правильність введених даних');
    } catch (error) {
      const apiError = error as AxiosError;
      const status = apiError?.response?.status;

      toast.error(
        (isAxiosError(error) && error.response?.data?.message) ||
          "Помилка реєстрації",
      );

      if (status === 400) {
        toast.error('Помилка реєстрації: перевірте правильність введених даних');
      } else if (status === 401) {
        toast.error('Помилка реєстрації: неправильна пошта або пароль');
      } else if (status === 409) {
        toast.error('Помилка реєстрації: така пошта вже зареєстрована');
      } else {
        toast.error('Помилка сервера: спробуйте зареєструватись пізніше');
      }
    }
  };

  return (
    <>
      <AuthTitle 
        title="Реєстрація"
        subtitle="Покращуємо своє життя разом!"
      />

      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {/* {({ isSubmitting, values, errors, touched, isValid, dirty }) => ( */}
        {({ isSubmitting, isValid, dirty }) => (
          <Form className={css.form} noValidate>
            <FormInput
              id="name"
              name="name"
              label="Ім'я та Прізвище*"
              placeholder="Ваше ім'я та прізвище"
            />

            <FormInput
              id="email"
              name="email"
              label="Пошта*"
              placeholder="hello@podorozhnyky.ua"
            />

            <FormInput
              id="password"
              name="password"
              label="Пароль*"
              placeholder="********" type="password"
            />

    {/* <pre>{JSON.stringify({ values, errors, touched }, null, 2)}</pre> */}

            <Button
              type="submit"
              buttonStyle='primary'
              className={css.button}
              disabled={ isSubmitting || !dirty || !isValid }
            >
              {isSubmitting ? (
                <Loader size="small" loaderStyle="secondary" />
              ) : (
                "Зареєструватись"
              )}
            </Button>

            <p className={css.note}>
              <span>Вже є акаунт?{" "}</span>
              <Link href="/auth/login" className={css.link}>
                Авторизуватись
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </>
  );
}
