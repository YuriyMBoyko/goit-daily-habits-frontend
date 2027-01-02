import { useInfiniteQuery } from '@tanstack/react-query';
import { getArticles } from '@/lib/api/articles';
import { ARTICLES_PER_PAGE } from '@/consts/consts';

export function useArticles(perPage = ARTICLES_PER_PAGE, category: string | undefined = undefined, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['articles', perPage, category],
    queryFn: ({ pageParam }) =>
      getArticles({
        page: pageParam,
        perPage,
        category,
        popular: true,
      }),
    initialPageParam: 1,
    enabled,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }

      return undefined;
    },
    refetchInterval: (query) => {
      return query.state.status === 'error' ? 5000 : false;
    },
  });
}