"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isAxiosError } from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useAuthStore } from "@/lib/store/authStore";
import { loginUser } from "@/lib/api/auth";
import styles from "./LoginForm.module.css";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Некоректний формат пошти")
    .required("Пошта обов'язкова"),
  password: Yup.string()
    .min(8, "Пароль має містити мінімум 8 символів")
    .required("Пароль обов'язковий"),
});

export default function LoginForm() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const user = await loginUser(values);
        setUser(user);

        toast.success("Вхід виконано успішно!");
        router.push("/profile");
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

  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Вхід</h1>
        <p className={styles.subtitle}>Раді знову бачити ефективну людину!</p>

        <form onSubmit={formik.handleSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              Пошта*
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="hello@podorozhnyky.ua"
              value={formik.values.email}
              onChange={formik.handleChange}
              disabled={isLoading}
              className={`${styles.input} ${
                formik.errors.email ? styles.inputError : ""
              }`}
            />
            {formik.errors.email && (
              <p className={styles.errorText}>{formik.errors.email}</p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>
              Пароль*
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="********"
              value={formik.values.password}
              onChange={formik.handleChange}
              disabled={isLoading}
              className={`${styles.input} ${
                formik.errors.password ? styles.inputError : ""
              }`}
            />
            {formik.errors.password && (
              <p className={styles.errorText}>{formik.errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`button-primary ${styles.submitBtn}`}
          >
            Увійти
          </button>
        </form>

        <p className={styles.bottomText}>
          Немає аккаунту?{" "}
          <Link href="/register" className={styles.registerLink}>
            Зареєструватись
          </Link>
        </p>
      </div>
    </section>
  );
}
