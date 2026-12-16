import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(3, "Name must contain at least 3 characters"),
  price: z.number().positive("Price must be greater than 0"),
});

export const productIdSchema = z
  .number()
  .int()
  .positive();

