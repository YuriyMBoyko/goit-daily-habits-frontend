import { cookies } from 'next/headers';
import { User } from '@/types/user';
import { nextServer } from '../api';

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('accessToken')?.value;
  if (!token) return null;

  const response = await nextServer.get('/users/me', {
    headers: {
      Cookie: cookieStore.toString(),
    }
  });

  return response.data;
}