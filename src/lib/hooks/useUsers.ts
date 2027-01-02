import { useInfiniteQuery } from '@tanstack/react-query';
import { getAllUsers } from '@/lib/api/users';
import { USERS_PER_PAGE } from '@/consts/consts';

export function useUsers(perPage = USERS_PER_PAGE, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['users', perPage],
    queryFn: ({ pageParam }) =>
      getAllUsers({
        page: pageParam,
        perPage,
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