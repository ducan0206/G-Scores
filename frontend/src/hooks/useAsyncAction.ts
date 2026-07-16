import { useCallback, useState } from 'react';
import { extractErrorMessage } from '../api/axios';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useAsyncAction<Args extends unknown[], T>(
  action: (...args: Args) => Promise<T>,
): AsyncState<T> & { run: (...args: Args) => Promise<void>; reset: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ data: null, loading: false, error: null });

  const run = useCallback(
    async (...args: Args) => {
      setState({ data: null, loading: true, error: null });
      try {
        const data = await action(...args);
        setState({ data, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: extractErrorMessage(err) });
      }
    },
    [action],
  );

  const reset = useCallback(() => setState({ data: null, loading: false, error: null }), []);

  return { ...state, run, reset };
}
