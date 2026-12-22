import { nextServer } from './api';
import { User } from '@/types/user';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const registerUser = async (payload: RegisterPayload) => {
  const { data } = await nextServer.post<User>('/auth/register', payload);
  return data;
}

export const loginUser = async (payload: LoginPayload) => {
  const { data } = await nextServer.post<User>('/auth/login', payload);
  return data;
}

export const refreshUserSession = async () => {
  const { data } = await nextServer.post('/auth/refresh');
  return data;
}
/*
let sessionCheck: Promise<boolean> | null = null;

export const checkSession = (): Promise<boolean> => {
  if (!sessionCheck) {
    sessionCheck = nextServer
      .get<{ success: boolean }>("/auth/refresh")
      .then(res => res.data.success)
      .catch(() => false)
      .finally(() => {
        sessionCheck = null;
      });
  }
  return sessionCheck;
};
*/
export const logoutUser = async () => {
  const { data } = await nextServer.post('/auth/logout');
  return data;
}
