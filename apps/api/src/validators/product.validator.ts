import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(3),
  price: z.number().positive(),
});

export const productIdSchema = z
  .number()
  .int()
  .positive();

