import { useEffect, useState } from 'react';
import { extractErrorMessage } from '../api/axios';
import { fetchAllSubjectStatistics } from '../api/student.api';
import { type SubjectStatistics } from '../types/student';

export function useAllSubjectStatistics() {
  const [data, setData] = useState<SubjectStatistics[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchAllSubjectStatistics()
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
  }, []);

  return { data, loading, error };
}
