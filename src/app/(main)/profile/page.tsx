import { redirect } from 'next/navigation';
import Container from '@/components/layout/Container/Container';
import ProfilePage from '@/components/profile/ProfilePage/ProfilePage';
import { getCurrentUser } from '@/lib/api/serverApi/users';

export default async function Profile() {
  const user = await getCurrentUser();

  if (!user) redirect('/auth/login');

  return (
    <Container>
      <ProfilePage user={user} />
    </Container>
  );
}
