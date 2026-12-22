import Container from "@/components/layout/Container/Container";
import styles from "./page.module.css";
import CreateArticleForm from "@/components/articles/CreateArticleForm/CreateArticleForm";

export default function CreateArticle() {
  return (
    <Container>
      <h1 className={styles.title}>Створити нову статтю</h1>
      <CreateArticleForm />
    </Container>
  );
}
