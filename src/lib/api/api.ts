import axios/*, { AxiosError }*/ from 'axios';
import { NEXT_SERVER_URL } from '@/consts/consts';

//export type ApiError = AxiosError<{ error: string }>;

export const nextServer = axios.create({
  baseURL: `${NEXT_SERVER_URL}/api`,
  withCredentials: true,
});
