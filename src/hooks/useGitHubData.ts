import { useEffect, useState } from 'react';
import fallbackData from '../data/github-fallback.json';
import type { GitHubPayload } from '../types/github';

const initialFallback = fallbackData as GitHubPayload;

export function useGitHubData() {
  const [data, setData] = useState<GitHubPayload>(initialFallback);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await fetch('/api/github', {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const json = (await response.json()) as GitHubPayload;
        if (!active || !json || !Array.isArray(json.repos)) return;
        setData(json);
        setIsFallback(json.source !== 'live');
      } catch {
        if (!active) return;
        setData(initialFallback);
        setIsFallback(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  return { data, loading, isFallback };
}
