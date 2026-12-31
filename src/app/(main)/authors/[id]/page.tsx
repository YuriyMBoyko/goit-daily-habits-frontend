import Link from 'next/link';

export default function AuthorProfilePage() {
  return (
    <div>
      <h1>Профіль автора</h1>
      <Link href="/authors">Повернутися до авторів</Link>
    </div>
  );
}