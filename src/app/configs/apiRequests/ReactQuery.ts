import { QueryClient } from '@tanstack/react-query';
import { requestsConstants, handleError, handleSuccess } from './settings';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true,
      retry: (failureCount, error: any) => {
        if ([401, 403, 404].includes(error?.response?.status)) {
          return false;
        }
        return failureCount < requestsConstants.retryCount;
      },
      refetchOnMount: true,
      staleTime: requestsConstants.staleTime,
      gcTime: requestsConstants.gcTime,
    },
    mutations: {
      onError: handleError,
      onSuccess: handleSuccess,
    },
  },
});
