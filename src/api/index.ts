import type { IUsersResponse } from "../types/user";

const API_URL = "https://dummyjson.com";

export const getUsers = async (
  query: string,
  skip: number,
  limit: number,
  signal?: AbortSignal,
): Promise<IUsersResponse> => {
  const url = query
    ? `${API_URL}/users/search?q=${query}&skip=${skip}&limit=${limit}`
    : `${API_URL}/users?skip=${skip}&limit=${limit}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};
