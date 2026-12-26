'use client';

import { RegisterPayload, registerUser } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/store/authStore';
import { useRouter } from 'next/navigation';
import * as Yup from 'yup';
import css from './RegistrationForm.module.css';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import toast from 'react-hot-toast';
import { isAxiosError, AxiosError } from 'axios';
import Link from 'next/link';

const initialValues: RegisterPayload = { name: '', email: '', password: '' };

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

  const handleSubmit = async (
    values: RegisterPayload,
    helpers: FormikHelpers<RegisterPayload>,
  ) => {
    try {
      const user = await registerUser(values);

      if (user) {
        setUser(user);
        toast.success('Ви успішно зареєструвались!');
        helpers.resetForm();
        router.refresh();
        router.push('/profile');
        return;
      }

      toast.error('Помилка реєстрації: перевірте правильність введених даних');
    } catch (error) {
      const apiError = error as AxiosError;
      const status = apiError?.response?.status;

      if (status === 400) {
        toast.error('Помилка реєстрації: перевірте правильність введених даних');
      } else if (status === 401) {
        toast.error('Помилка реєстрації: неправильна пошта або пароль');
      } else if (status === 409) {
        toast.error('Помилка реєстрації: така пошта вже зареєстрована');
      } else {
        toast.error('Помилка сервера: спробуйте зареєструватись пізніше');
      }


      // toast.error(
      //   (isAxiosError(error) && error.response?.data?.message) ||
      //     "Помилка реєстрації",
      // );
    }
  };

  return (
    <section className={css.section}>
      <div className={css.title}>
        <h2 className={css.title_header}>Реєстрація</h2>
        <p className={css.title_text}>Покращуємо своє життя разом!</p>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {/* {({ isSubmitting, values, errors, touched, isValid, dirty }) => ( */}
        {({ isSubmitting, isValid, dirty }) => (
          <Form className={css.form} noValidate>
            <div className="form-input-wrapper">
              <label className="form-label" htmlFor="name">Ім’я та Прізвище*</label>
              <Field
                id="name"
                name="name"
                placeholder="Ваше ім’я та прізвище"
                className="form-input"
              />
              <ErrorMessage
                name="name"
                component="span"
                className="form-input-error"
              />
            </div>

            <div className="form-input-wrapper">
              <label className="form-label" htmlFor="email">Пошта*</label>
              <Field
                id="email"
                name="email"
                type="email"
                placeholder="hello@podorozhnyky.ua"
                className="form-input"
              />
              <ErrorMessage
                name="email"
                component="span"
                className="form-input-error"
              />
            </div>

            <div className="form-input-wrapper">
              <label className="form-label" htmlFor="password">Пароль*</label>
              <Field
                id="password"
                name="password"
                type="password"
                placeholder="********"
                className="form-input"
              />
              <ErrorMessage
                name="password"
                component="span"
                className="form-input-error"
              />
            </div>

    {/* <pre>{JSON.stringify({ values, errors, touched }, null, 2)}</pre> */}

            <button
              type="submit"
              className={`button-primary ${css.button}`}
              disabled={ isSubmitting || !dirty || !isValid }
            >
              {isSubmitting ? (
                <span
                  className={css.loader}
                  role="status"
                  aria-label="Завантаження"
                />
              ) : (
                "Зареєструватись"
              )}
            </button>

            <p className={css.note}>
              <span>Вже є акаунт?{" "}</span>
              <Link href="/auth/login" className={css.link}>
                Авторизуватись
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </section>
  );
}
