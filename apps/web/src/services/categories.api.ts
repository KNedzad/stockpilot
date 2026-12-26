import type { Category } from "../types/Category";

export const getCategories = async (): Promise<Category[]> => {
    const response = await fetch("http://localhost:3000/categories");

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};
