import { Request, Response, NextFunction } from "express";
import { z } from "zod";


export const validate = (
  schema: z.ZodType
) => {
  return (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
const result = schema.safeParse(request.body);

        if (!result.success) {

        return response.status(400).json({errors: result.error.issues,});

        }
        request.body = result.data;
        next();
  };
};