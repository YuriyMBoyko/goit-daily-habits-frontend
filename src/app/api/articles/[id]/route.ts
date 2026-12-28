import { isAxiosError } from 'axios';
import { NextResponse } from 'next/server';
import type { ArticleDetailData } from '@/components/articles/ArticleDetail/ArticleDetail';
import type { Article } from '@/types/article';
import { nodeServer } from '../../api';

type ArticleResponse = ArticleDetailData & Pick<Article, 'category' | 'rate'>;

function articleError(status: number) {
  let message = 'Не вдалося завантажити статтю';
  if (status === 400) message = 'Некоректний ідентифікатор статті';
  if (status === 404) message = 'Статтю не знайдено';
  return NextResponse.json({ message }, { status });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) return articleError(400);

  try {
    const { data } = await nodeServer.get<ArticleResponse>(`/articles/${id}`, {
      timeout: 10000,
    });

    if (
      data?._id !== id.toLowerCase() ||
      typeof data.title !== 'string' ||
      typeof data.article !== 'string' ||
      typeof data.img !== 'string' ||
      typeof data.date !== 'string' ||
      typeof data.ownerId !== 'string' ||
      typeof data.category !== 'string' ||
      typeof data.rate !== 'number' ||
      (data.author !== null &&
        (typeof data.author?._id !== 'string' || typeof data.author.name !== 'string'))
    ) {
      return articleError(502);
    }

    const { _id, title, article, img, date, ownerId, category, rate, author } = data;
    return NextResponse.json({
      _id, title, article, img, date, ownerId, category, rate,
      author: author && { _id: author._id, name: author.name },
    });
  } catch (error) {
    if (!isAxiosError(error)) return articleError(500);
    const status = error.response?.status;
    if (status === 400 || status === 404) return articleError(status);
    return articleError(status ? 502 : 503);
  }
}
