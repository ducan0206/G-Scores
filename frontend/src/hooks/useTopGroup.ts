import { useEffect, useState } from 'react';
import { extractErrorMessage } from '../api/axios';
import { fetchTopByGroup } from '../api/student.api';
import { Group, type TopGroupEntry } from '../types/student';

export function useTopGroup(group: Group) {
  const [data, setData] = useState<TopGroupEntry[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchTopByGroup(group)
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(extractErrorMessage(err));
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [group]);

  return { data, loading, error };
}
