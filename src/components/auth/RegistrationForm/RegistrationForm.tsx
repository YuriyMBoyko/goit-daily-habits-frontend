"use client";

import { RegisterPayload, registerUser } from "@/lib/api/auth";
import { useAuthStore } from "@/lib/store/authStore";
import { useRouter } from "next/navigation";
import * as Yup from "yup";
import css from "./RegistrationForm.module.css";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import Link from "next/link";

const initialValues: RegisterPayload = { name: "", email: "", password: "" };

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Iм'я має складатися щонайменше з 2 символів")
    .max(32, "Ім’я не може бути довшим за 32 символи")
    .required("Будь ласка, введіть дійсне ім’я."),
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
      helpers.resetForm();
      setUser(user);
      router.replace("/profile");
    } catch (error) {
      toast.error(
        (isAxiosError(error) && error.response?.data?.message) ||
          "Помилка реєстрації",
      );
    }
  };

  return (
    <section className={css.section}>
      <h1 className={css.title}>Реєстрація</h1>
      <p className={css.text}>Покращуємо своє життя разом!</p>

      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={css.form} method="post" noValidate>
            <div className={css.wrapper}>
              <label htmlFor="name">Ім’я та Прізвище*</label>
              <Field
                id="name"
                name="name"
                placeholder="Ваше ім’я та прізвище"
                className={css.input}
              />
              <ErrorMessage
                name="name"
                component="span"
                className={css.error}
              />
            </div>

            <div className={css.wrapper}>
              <label htmlFor="email">Пошта*</label>
              <Field
                id="email"
                name="email"
                type="email"
                placeholder="hello@podorozhnyky.ua"
                className={css.input}
              />
              <ErrorMessage
                name="email"
                component="span"
                className={css.error}
              />
            </div>

            <div className={css.wrapper}>
              <label htmlFor="password">Пароль*</label>
              <Field
                id="password"
                name="password"
                type="password"
                placeholder="********"
                className={css.input}
              />
              <ErrorMessage
                name="password"
                component="span"
                className={css.error}
              />
            </div>

            <button
              type="submit"
              className={`button-primary ${css.button}`}
              disabled={isSubmitting}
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
          </Form>
        )}
      </Formik>

      <p className={css.note}>
        Вже є акаунт?{" "}
        <Link href="/auth/login" className={css.link}>
          Авторизуватись
        </Link>
      </p>
    </section>
  );
}
