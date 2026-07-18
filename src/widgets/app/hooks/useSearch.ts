import { useState, useEffect } from 'react';

export function useSearch(topic: string | null) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!topic) {
      setData(null);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch(`/api/search?topic=${encodeURIComponent(topic)}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch search results');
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
  }, [topic]);

  return { data, loading, error };
}
