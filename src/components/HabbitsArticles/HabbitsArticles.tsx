import type { Article } from '@/types/article';
import css from './HabbitsArticles.module.css';

interface HabbitsArticlesProps {
  articles: Article[];
}

function getCategoryName(category: Article['category']): string {
  return typeof category === 'string' ? category : category.category;
}

export default function HabbitsArticles({ articles }: HabbitsArticlesProps) {
  if (articles.length === 0) {
    return <p className={css.emptyMessage}>Статей не знайдено</p>;
  }

  return (
    <ul className={css.list}>
      {articles.map((article) => (
        <li className={css.item} key={article._id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={css.image}
            src={article.img}
            alt=""
          />
          <div className={css.content}>
            <p className={css.category}>{getCategoryName(article.category)}</p>
            <h2 className={css.title}>{article.title}</h2>
            <p className={css.description}>{article.article}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
