import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(3),
  price: z.number().positive(),
  categoryId: z.number().int().positive().nullable().optional()
});

export const productIdSchema = z
  .number()
  .int()
  .positive();

