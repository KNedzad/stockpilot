import { Request, Response } from "express";
import { getAllCategories, createCategory, getCategoryById, updateCategory, deleteCategory } from "./categories.service.js";
import { createCategorySchema } from "./categories.schema.js";

export const getCategories = async (
  req: Request,
  res: Response  
) => {

  const categories = await getAllCategories();
  
    res.json(categories);  
  
};

export const createCategoryController = async (
  req: Request,
  res: Response
) => {

    const result = createCategorySchema.safeParse(req.body);
   
   if (!result.success) {
         res.status(400).json(result.error);
        return;
   }

   const newCategory = await createCategory(result.data.name);

   res.status(201).json(newCategory);
 
};

export const getCategoriesById = async (
  req: Request,
  res: Response
) => {  
    
    const id =  Number(req.params.id);

    const category = await getCategoryById(id);
    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }
    res.json(category);
}

export const updateCategoryController = async (
  req: Request,
  res: Response
) => {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({
                message: "Invalid category ID"
            });
            return;
            }
    const result = createCategorySchema.safeParse(req.body);

     if (!result.success) {
         res.status(400).json(result.error);
        return;
   }

    const editCategory = await updateCategory(id, result.data.name);
    if (!editCategory) {
            res.status(404).json({
                message: "Category not found"
            });
            return;
            }
    res.json(editCategory);
  
};

export const deleteCategoryController = async (
  req: Request,
  res: Response
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid category ID"
    });
    return;
  }

  const deletedCategory = await deleteCategory(id);

  if (!deletedCategory) {
    res.status(404).json({
      message: "Category not found"
    });
    return;
  }

  res.status(204).send();
};