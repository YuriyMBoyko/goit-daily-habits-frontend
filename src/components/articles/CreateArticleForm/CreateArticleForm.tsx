import styles from "./CreateArticleForm.module.css";

export default function CreateArticleForm() {
  return (
    <form className={styles.form}>
      <div className={styles.imageBox}>
        <p className={styles.label}>Обкладинка статті</p>

        <div className={styles.imagePreview}></div>

        <label
          htmlFor="img"
          className={`button-secondary-small ${styles.imageBtn}`}
        >
          Завантажити фото
        </label>

        <input
          type="file"
          id="img"
          name="img"
          accept="image/*"
          className={styles.imageInput}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="title" className={styles.label}>
          Заголовок
        </label>

        <input
          type="text"
          id="title"
          name="title"
          placeholder="Введіть заголовок історії"
          className={styles.input}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="category" className={styles.label}>
          Категорія
        </label>

        <div className={styles.selectBox}>
          <select
            id="category"
            name="category"
            className={`${styles.input} ${styles.select}`}
            defaultValue=""
            required
          >
            <option value="" disabled>
              Категорія
            </option>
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
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="article" className={styles.label}>
          Текст статті
        </label>

        <textarea
          id="article"
          name="article"
          placeholder="Ваша стаття тут"
          className={`${styles.input} ${styles.textarea}`}
        />
      </div>

      <div className={styles.buttons}>
        <button type="button" className={`button-secondary ${styles.btn}`}>
          Відмінити
        </button>

        <button
          type="submit"
          className={`button-primary ${styles.btn}`}
          disabled
        >
          Зберегти
        </button>
      </div>
    </form>
  );
}
