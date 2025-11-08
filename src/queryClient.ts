import { QueryClient } from "@tanstack/react-query";

// const ONE_SECOND = 1 * 1000;
const FIVE_MINUTES = 5 * 60 * 1000;
const TEN_MINUTES = 10 * 60 * 1000;
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: FIVE_MINUTES, // 5 minutes
      gcTime: TEN_MINUTES, // 10 minutes
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});
