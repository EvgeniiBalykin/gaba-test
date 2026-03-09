import { useEffect, useState } from "react";
import { getUsers } from "../api";
import type { IUsersResponse } from "../types/user";

export function useUsers(query: string, skip: number, limit: number) {
  const [data, setData] = useState<IUsersResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await getUsers(query, skip, limit, controller.signal);
        setData(response);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          console.error(err);
          setError("Failed to load users");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [query, skip, limit]);

  return { data, loading, error };
}
