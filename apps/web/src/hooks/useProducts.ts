import { useState, useEffect } from "react";
import type { Product } from "../types/Product";
import { getProducts, deleteProduct, createProduct, updateProduct } from "../services/products.api";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;

    getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((error) => {
        if (active) console.error(error);
      });

    return () => {
      active = false;
    };
  }, []);

   const removeProduct = async (id: number) => {
    await deleteProduct(id);  

    setProducts((prevProducts) =>
    prevProducts.filter((product) => product.id !== id));
 
    };
    const addProduct = async (name: string, price: number, categoryId: number | null) => {
    const newProduct = await createProduct(name, price, categoryId);

    setProducts((prevProducts) => [...prevProducts, newProduct]);
    };
    const editProduct = async (
    id: number,
    name: string,
    price: number,
    categoryId: number | null
    ) => {
    const updatedProduct = await updateProduct(id, name, Number(price), categoryId);

    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );

    };

    return {
    products,
    setProducts,
    removeProduct,
    addProduct,  
    editProduct,
  };
};


