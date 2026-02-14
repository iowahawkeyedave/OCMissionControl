"use client";

import { useEffect, useState } from "react";

export function usePolledData<T>(url: string, refreshMs = 15000, initialData: T) {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const nextData = (await res.json()) as T;
        if (mounted) {
          setData(nextData);
          setError(null);
        }
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    const timer = setInterval(() => void load(), refreshMs);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, [url, refreshMs]);

  return { data, loading, error };
}
