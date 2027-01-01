import type { Metadata } from 'next';
import AuthorPageView from './AuthorPageView';

export const metadata: Metadata = {
  title: 'Профіль автора | Щоденці',
  description: 'Публічний профіль автора та його опубліковані статті у «Щоденцях».',
};

interface AuthorPageProps {
  params: Promise<{ authorId: string }>;
};

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { authorId } = await params;
  return (
    <AuthorPageView authorId={authorId} />
  )
}
