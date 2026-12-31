import { Router } from "express";
import { addStockController, removeStockController, getProductInventoryController } from "./inventory.controller.js";
import { addStockSchema, removeStockSchema } from "./inventory.schema.js";
import { validate } from "../../middlewares/validate.middleware.js";

const router = Router();
router.post("/in", validate(addStockSchema), addStockController);
router.post("/out", validate(removeStockSchema), removeStockController);
router.get("/:productId", getProductInventoryController);


export default router;