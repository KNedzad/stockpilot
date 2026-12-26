import { useState, useEffect } from "react";
import type { Category } from "../types/Category";
import { getCategories } from "../services/categories.api";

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
  

  return {
    categories,
    setCategories
  };
};