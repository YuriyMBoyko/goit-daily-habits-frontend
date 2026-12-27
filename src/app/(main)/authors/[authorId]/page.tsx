import type { Metadata } from 'next';
import AuthorPageClient from '@/components/authors/AuthorPageClient/AuthorPageClient';

export const metadata: Metadata = {
  title: 'Профіль автора | Щоденці',
  description: 'Публічний профіль автора та його опубліковані статті у «Щоденцях».',
};

type AuthorPageProps = {
  params: Promise<{ authorId: string }>;
};

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { authorId } = await params;

  return <AuthorPageClient authorId={authorId} />;
}
