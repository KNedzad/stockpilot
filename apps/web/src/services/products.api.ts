import type { Product } from "../types/Product";

export const getProducts = async (): Promise<Product[]> => {

  const response = await fetch("http://localhost:3000/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

export const createProduct = async (
  name: string,
  price: number,
  categoryId: number | null
): Promise<Product> => {

  const response = await fetch("http://localhost:3000/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
   body: JSON.stringify({ name, price, categoryId })
  });
  if (!response.ok) {
    throw new Error("Failed to create product");
  }

  return response.json();
};

export const updateProduct = async (
  id: number,
  name: string,
  price: number,
  categoryId: number | null
): Promise<Product> => {

   const response = await fetch(
      `http://localhost:3000/products/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          price: Number(price),
          categoryId : categoryId
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update product!");
    }
    
    return response.json();
};

export const deleteProduct = async (
  id: number
): Promise<void> => {
 const response = await fetch("http://localhost:3000/products/" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },   
  });
  if (!response) {
    throw new Error("Failed to delete product");
  }
  
};