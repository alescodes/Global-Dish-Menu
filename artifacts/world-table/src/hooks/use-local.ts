import { useCallback, useEffect, useState } from "react";

export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }, [key, value]);
  return [value, setValue] as const;
}

export function useFavorites() {
  const [ids, setIds] = useLocalState<string[]>("world-table:favorites", []);
  const toggle = useCallback(
    (id: string) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])),
    [setIds],
  );
  return { ids, toggle, has: (id: string) => ids.includes(id) };
}

export interface ChefInquiry {
  id: string;
  dishId: string;
  dishName: string;
  name: string;
  contact: string;
  area: string;
  date: string;
  guests: number;
  notes: string;
  savedAt: string;
}

export function useInquiries() {
  return useLocalState<ChefInquiry[]>("world-table:chef-inquiries", []);
}
