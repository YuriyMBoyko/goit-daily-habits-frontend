import axios/*, { AxiosError }*/ from "axios";
import { NODE_SERVER_URL } from '@/consts/consts';

//export type ApiError = AxiosError<{ error: string }>;

export const nodeServer = axios.create({
  baseURL: `${NODE_SERVER_URL}/api`,
  withCredentials: true,
});
