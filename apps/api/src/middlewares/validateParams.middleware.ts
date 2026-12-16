import { Request, Response, NextFunction } from "express";
import { productIdSchema } from "../validators/product.validator.js";

export const validateProductId = (
  request: Request,
  response: Response,
  next: NextFunction
) => {

  const result = productIdSchema.safeParse(
    Number(request.params.id)
  ); 
      if (!result.success) {
      return response.status(400).json({
          errors: result.error.issues,
      });
      }  
   
    next();
  
};