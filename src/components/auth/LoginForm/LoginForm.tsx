'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { isAxiosError, AxiosError } from 'axios';
import { Formik, Form/*, FormikHelpers*/ } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import AuthTitle from '../AuthTitle/AuthTitle';
import FormInput from '@/components/ui/FormInput/FormInput';
import { useAuthStore } from '@/lib/store/authStore';
import { LoginPayload, loginUser } from '@/lib/api/auth';
import Loader from "@/components/ui/Loader/Loader";
import styles from './LoginForm.module.css';
import Button from '@/components/ui/Button/Button';

const validationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Будь ласка, введіть дійсну поштову адресу")
//    .max(64, "Пошта не може бути довшою за 64 символи")
    .required("Будь ласка, введіть пошту"),
  password: Yup.string(),
});

export default function LoginForm() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
//  const [isLoading, setIsLoading] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);
  
  const initialValues: LoginPayload = { email: '', password: '' };
/*
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const user = await loginUser(values);
        setUser(user);

        toast.success('Вхід виконано успішно!');
        router.push('/profile');
      } catch (error) {
        if (isAxiosError(error)) {
          toast.error(
            error.response?.data?.message || "Помилка входу. Перевірте дані.",
          );
        } else {
          toast.error("Щось пішло не так. Спробуйте пізніше.");
        }
      } finally {
        setIsLoading(false);
      }
    },
  });
*/
  const handleSubmit = async (
    values: LoginPayload,
//    helpers: FormikHelpers<LoginPayload>,
  ) => {
    try {

      const user = await loginUser(values);

      if (user) {
        setUser(user);
        toast.success('Вхід виконано успішно!');
        router.replace('/profile');
        router.refresh();
//        helpers.resetForm();
        return;
      }

      toast.error('Помилка входу: перевірте правильність введених даних');
    } catch (error) {
      const apiError = error as AxiosError;
      const status = apiError?.response?.status;

      toast.error(
        (isAxiosError(error) && error.response?.data?.message) ||
          "Помилка реєстрації",
      );

      if (status === 400) {
        toast.error('Помилка входу: перевірте правильність введених даних');
      } else if (status === 401) {
        toast.error('Помилка входу: неправильна пошта або пароль');
      } else {
        toast.error('Помилка сервера: спробуйте пізніше');
      }
    }
  };

  return (
    <>
      <AuthTitle title="Вхід" subtitle="Раді знову бачити ефективну людину!" />

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, isValid, dirty }) => (
          <Form className={styles.form} noValidate>
            <FormInput
              ref={emailInputRef}
              id="email"
              name="email"
              label="Пошта*"
              placeholder="hello@podorozhnyky.ua"
            />

            <FormInput
              id="password"
              name="password"
              label="Пароль*"
              placeholder="********"
              type="password"
            />

            <Button
              buttonType="submit"
              buttonStyle="primary"
              className={styles.button}
              disabled={isSubmitting || !dirty || !isValid}
            >
              {isSubmitting ? (
                <Loader size="small" loaderStyle="secondary" />
              ) : (
                "Увійти"
              )}
            </Button>

            <p className={styles.note}>
              <span>Немає аккаунту? </span>
              <Link href="/auth/register" className={styles.link}>
                Зареєструватись
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </>
  );
}
