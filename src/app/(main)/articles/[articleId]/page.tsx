import Popular from "@/components/home/Popular/Popular";
import ArticleSection from "@/components/articles/ArticleSection/ArticleSection";

type ArticleProps = {
  params: Promise<{ articleId: string }>;
};

const ArticlePage = async ({ params }: ArticleProps) => {
  const { articleId } = await params;
  // змінити на статтю з запиту на бек
  const article = {
    _id: articleId,
    title: "Як сформувати звичку ранкового підйому",
    article: "Тут буде текст статті.",
    img: "",
    date: "2025-03-27",
    ownerId: { _id: "1", name: "Анастасія Олійник" },
  };

  return (
    <>
      <ArticleSection article={article} />
      <Popular title="Популярні історії" isArticlePage />
    </>
  );
};

export default ArticlePage;
