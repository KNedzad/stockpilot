import type { Category } from "../types/Category";

export const getCategories = async (): Promise<Category[]> => {
    const response = await fetch("http://localhost:3000/categories");

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};
export const createCategory = async (
  name: string
): Promise<Category> => {

   const response = await fetch("http://localhost:3000/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
   body: JSON.stringify({ name })
  });
  if (!response.ok) {
    throw new Error("Failed to create category");
  }

  return response.json();
};
export const deleteCategory = async (
  id: number
): Promise<void> => {

  const response = await fetch(
    `http://localhost:3000/categories/${id}`,
    {
      method: "DELETE"
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete category");
  }
};
export const updateCategory = async (
  id: number,
  name: string
): Promise<Category> => {

    const response = await fetch(
      `http://localhost:3000/categories/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
         
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update Category!");
    }
    
    return response.json();

};