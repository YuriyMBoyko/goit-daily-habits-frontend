import { useMutation, useQueryClient, InfiniteData } from '@tanstack/react-query';
import { toggleArticleSaved } from '@/lib/api/users';
import { ArticlesResponse } from '@/lib/api/articles';

interface ToggleSaveVariables {
  articleId: string;
  save: boolean;
}

export function useToggleArticleSaved() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ articleId, save }: ToggleSaveVariables) =>
      toggleArticleSaved(articleId, save),

    onSuccess: (_response, { articleId, save }) => {
      queryClient.setQueriesData<InfiniteData<ArticlesResponse>>(
        { queryKey: ['articles'] },
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              articles: page.articles.map((article) => {
                if (article._id !== articleId) return article;

                return {
                  ...article,
                  isSaved: save, // ставимо точне значення save, яке передали
                  savesCount: save
                    ? (article.savesCount ?? 0) + 1
                    : Math.max(0, (article.savesCount ?? 0) - 1),
                };
              }),
            })),
          };
        }
      );
    },
});
}