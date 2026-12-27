import { useState, useEffect } from "react";
import type { Category } from "../types/Category";
import { getCategories, createCategory, deleteCategory, updateCategory } from "../services/categories.api";

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    let active = true;

    getCategories()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch((error) => {
        if (active) console.error(error);
      });

    return () => {
      active = false;
    };
  }, []);

  const addCategory = async (name: string) => {
    const newCategory = await createCategory(name);

    setCategories((prevCategories) => [
      ...prevCategories,
      newCategory
    ]);
  };

  const removeCategory = async (id: number) => {
  await deleteCategory(id);  
  
      setCategories((prevCategories) =>
      prevCategories.filter((category) => category.id !== id));   
  
  };

const editCategory = async (
  id: number,
  name: string
) => {
  const updatedCategory = await updateCategory(id, name);

   setCategories((prevCategories) =>
      prevCategories.map((Category) =>
        Category.id === updatedCategory.id
          ? updatedCategory
          : Category
      )
    );
};
  return {
    categories,
    setCategories,
    addCategory,
    removeCategory,
    editCategory
  };
};