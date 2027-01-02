import { 
  useInfiniteQuery, 
  useQueryClient, 
  type InfiniteData 
} from '@tanstack/react-query';
import { 
  type UsersResponse,
  type UserProfileResponse,
  getUserProfile 
} from '@/lib/api/users';

export function useUser(userId: string, perPage = 6, enabled = true) {
  const queryClient = useQueryClient();

  return useInfiniteQuery<UserProfileResponse>({
    queryKey: ['user', userId, perPage],
    queryFn: ({ pageParam }) =>
      getUserProfile(userId, { page: pageParam as number, perPage }),
    initialPageParam: 1,
    enabled,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    // Підставляємо вже завантаженого автора з кешу списку для миттєвого рендеру шапки
    placeholderData: () => {
      const queries = queryClient.getQueriesData<InfiniteData<UsersResponse>>({
        queryKey: ['users'],
      });

      for (const [, data] of queries) {
        for (const page of data?.pages ?? []) {
          const foundUser = page?.users?.find((user) => user._id === userId);
          
          if (foundUser) {
            return {
              pages: [
                {
                  ...foundUser,
                  articles: [], // Статті з'являться, щойно завершиться фоновий запит
                  page: 1,
                  perPage,
                  totalArticles: foundUser.articlesAmount ?? 0,
                  totalPages: 1,
                },
              ],
              pageParams: [1],
            };
          }
        }
      }

      return undefined;
    },
  });
}
