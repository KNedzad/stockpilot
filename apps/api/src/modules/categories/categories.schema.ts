import { z } from "zod";

import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().trim().min(3)
});