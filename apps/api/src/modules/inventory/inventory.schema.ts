import { z } from "zod";

export const addStockSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

export const removeStockSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().positive(),
});