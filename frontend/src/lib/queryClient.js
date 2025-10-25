// client/src/lib/queryClient.js
import { QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // Retry failed requests once
      staleTime: 60 * 1000, // 1 minute default stale time
    },
    mutations: {
      onError: (error) => {
        // Global mutation error handling (e.g., show a notification)
        console.error("Global Mutation Error:", error.response?.data?.message || error.message);
      },
    },
  },
});

export default queryClient;