import { Router } from "express";
import { getProducts } from "./products.controller.js";
import { getProductsById } from "./products.controller.js";
import { createProduct } from "./products.controller.js";
import { deleteProduct } from "./products.controller.js";
import { updateProduct } from "./products.controller.js";
import { createProductSchema } from "../../validators/product.validator.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { validateProductId } from "../../middlewares/validateParams.middleware.js";
const router = Router();

router.get("/", getProducts);
router.get("/:id", validateProductId, getProductsById);
router.post("/", validate(createProductSchema),  createProduct);
router.delete("/:id",validateProductId, deleteProduct);
router.put("/:id",validateProductId,validate(createProductSchema), updateProduct);

export default router;