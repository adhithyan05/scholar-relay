import { useState, useEffect } from 'react';

export function useWorkspace() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch('/api/workspace')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch workspace');
        return res.json();
      })
      .then((json) => {
        if (json.error) throw new Error(json.error);
        if (isMounted) setData(json);
      })
      .catch((err) => {
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading, error };
}
