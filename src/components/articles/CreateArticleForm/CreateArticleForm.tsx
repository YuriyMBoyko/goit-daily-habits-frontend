"use client";

import { useState, useEffect, useRef } from "react";
import type { ChangeEvent } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import styles from "./CreateArticleForm.module.css";
import { getCategories } from "@/lib/api/categories";
import type { Category } from "@/types/category";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { createArticle } from "@/lib/api/clientApi/articles";

interface ArticleFormValues {
  img: File | null;
  title: string;
  category: string;
  article: string;
}

const initialValues: ArticleFormValues = {
  img: null,
  title: "",
  category: "",
  article: "",
};

const validationSchema = Yup.object({
  img: Yup.mixed<File>()
    .required("Завантажте обкладинку статті")
    .test(
      "fileSize",
      "Розмір зображення не повинен перевищувати 1 МБ",
      (file) => !file || file.size <= 1024 * 1024,
    )
    .test(
      "fileType",
      "Дозволено лише зображення",
      (file) => !file || file.type.startsWith("image/"),
    ),

  title: Yup.string()
    .trim()
    .min(2, "Мінімум 2 символи")
    .max(40, "Максимум 40 символів")
    .required("Введіть заголовок"),

  category: Yup.string()
    .matches(/^[a-fA-F0-9]{24}$/, "Некоректна категорія")
    .required("Оберіть категорію"),

  article: Yup.string()
    .trim()
    .min(12, "Мінімум 12 символів")
    .max(3000, "Максимум 3000 символів")
    .required("Введіть текст статті"),
});
export default function CreateArticleForm() {
  const router = useRouter();

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [categories, setCategories] = useState<Category[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const formik = useFormik<ArticleFormValues>({
    initialValues,
    validationSchema,
    validateOnMount: true,

    onSubmit: async (values) => {
      try {
        const formData = new FormData();

        formData.append("title", values.title.trim());
        formData.append("article", values.article.trim());
        formData.append("category", values.category);

        if (values.img) {
          formData.append("img", values.img);
        }

        const newArticle = await createArticle(formData);

        toast.success("Статтю успішно створено!");

        router.push(`/articles/${newArticle._id}`);
      } catch (error) {
        if (isAxiosError(error)) {
          const message =
            error.response?.data?.response?.message ||
            "Не вдалося створити статтю";

          toast.error(message);
        } else {
          toast.error("Щось пішло не так. Спробуй ще раз");
        }
      }
    },
  });

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    void formik.setFieldValue("img", file);
    void formik.setFieldTouched("img", true, false);

    const imageUrl = URL.createObjectURL(file);
    setImagePreview(imageUrl);
  };

  const handleCancel = () => {
    formik.resetForm();
    setImagePreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();

        setCategories(data.categories);
      } catch (error) {
        console.error("Не вдалося завантажити категорії", error);
      }
    };

    void fetchCategories();
  }, []);

  return (
    <form className={styles.form} onSubmit={formik.handleSubmit} noValidate>
      <div className={styles.imageBox}>
        <p className={styles.label}>Обкладинка статті</p>

        <div
          className={styles.imagePreview}
          style={
            imagePreview
              ? { backgroundImage: `url("${imagePreview}")` }
              : undefined
          }
        />

        <label
          htmlFor="img"
          className={`button-secondary-small ${styles.imageBtn}`}
        >
          Завантажити фото
        </label>

        <input
          ref={fileInputRef}
          type="file"
          id="img"
          name="img"
          accept="image/*"
          className={styles.imageInput}
          onChange={handleImageChange}
        />

        {formik.touched.img && formik.errors.img && (
          <p className={styles.errorText}>{formik.errors.img}</p>
        )}
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="title" className={styles.label}>
          Заголовок
        </label>

        <input
          type="text"
          id="title"
          placeholder="Введіть заголовок історії"
          className={`${styles.input} ${
            formik.touched.title && formik.errors.title ? styles.errorInput : ""
          }`}
          {...formik.getFieldProps("title")}
        />

        {formik.touched.title && formik.errors.title && (
          <p className={styles.errorText}>{formik.errors.title}</p>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="category" className={styles.label}>
          Категорія
        </label>

        <div className={styles.selectBox}>
          <select
            id="category"
            className={`${styles.input} ${styles.select} ${
              formik.touched.category && formik.errors.category
                ? styles.errorInput
                : ""
            }`}
            {...formik.getFieldProps("category")}
            required
          >
            <option value="" disabled>
              Категорія
            </option>

            {categories.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name ?? item.category}
              </option>
            ))}
          </select>

          <svg
            className={styles.arrow}
            width="24"
            height="24"
            aria-hidden="true"
          >
            <use href="/icons.svg#keyboard_arrow_down" />
          </svg>
        </div>

        {formik.touched.category && formik.errors.category && (
          <p className={styles.errorText}>{formik.errors.category}</p>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="article" className={styles.label}>
          Текст статті
        </label>

        <textarea
          id="article"
          placeholder="Ваша стаття тут"
          className={`${styles.input} ${styles.textarea} ${
            formik.touched.article && formik.errors.article
              ? styles.errorInput
              : ""
          }`}
          {...formik.getFieldProps("article")}
        />

        {formik.touched.article && formik.errors.article && (
          <p className={styles.errorText}>{formik.errors.article}</p>
        )}
      </div>

      <div className={styles.buttons}>
        <button
          type="button"
          className={`button-secondary ${styles.btn}`}
          onClick={handleCancel}
          disabled={formik.isSubmitting}
        >
          Відмінити
        </button>

        <button
          type="submit"
          className={`button-primary ${styles.btn}`}
          disabled={!formik.dirty || formik.isSubmitting}
          aria-busy={formik.isSubmitting}
        >
          {formik.isSubmitting ? (
            <span
              className={styles.loader}
              role="status"
              aria-label="Збереження статті"
            />
          ) : (
            "Зберегти"
          )}
        </button>
      </div>
    </form>
  );
}
