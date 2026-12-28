import { nextServer } from "../api";
import type { Article } from "@/types/article";

export const createArticle = async (formData: FormData): Promise<Article> => {
  const { data } = await nextServer.post<Article>("/articles", formData);

  return data;
};
