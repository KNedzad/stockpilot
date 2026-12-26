import { Router } from "express";
import { getCategories, createCategoryController, getCategoriesById, updateCategoryController, deleteCategoryController} from "./categories.controller.js";

const router = Router();

router.get("/", getCategories);
router.post("/", createCategoryController);
router.get("/:id", getCategoriesById);
router.put("/:id", updateCategoryController);
router.delete("/:id", deleteCategoryController);


export default router;