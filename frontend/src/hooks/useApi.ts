/**
 * Custom hook for API calls
 */

import { useState, useCallback } from 'react';
import { apiService } from '@/services/api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T,>(initialData: T | null = null) => {
  const [state, setState] = useState<UseApiState<T>>({
    data: initialData,
    loading: false,
    error: null,
  });

  const call = useCallback(async (apiFunction: () => Promise<any>) => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await apiFunction();
      setState({ data: response.data, loading: false, error: null });
      return response.data;
    } catch (e) {
      const error = e instanceof Error ? e.message : 'An error occurred';
      setState({ data: null, loading: false, error });
      throw e;
    }
  }, []);

  return {
    ...state,
    call,
    reset: () => setState({ data: initialData, loading: false, error: null }),
  };
};

export default useApi;
