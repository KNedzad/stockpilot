import { Request, Response } from "express";
import { getAllProducts, findProductById, addProduct, deleteProductById, updateProductById, } from "./products.service.js";
import { request } from "node:http";
import { createProductSchema, productIdSchema } from "../../validators/product.validator.js";


export const getProducts = async (
  _request: Request,
  response: Response
) => {
   const products = await getAllProducts();

  response.json(products);  
};
 export const getProductsById = async (
  request: Request,
  response: Response
) => {  
    const idResult = productIdSchema.safeParse(
    Number(request.params.id)
    );

    if (!idResult.success) {
    return response.status(400).json({
        message: "Invalid product id",
    });
    }

    const id = idResult.data;

    const product = await findProductById(id);
    if (!product) {
      return response.status(404).json({
        message: "Product not found",
      });
    }
    response.json(product);
}
export const createProduct = async (
    request: Request,
    response: Response
) => {
        const result = createProductSchema.safeParse(
        request.body
        );
        if (!result.success) {
            return response.status(400).json({
                errors: result.error.issues,
            });
        }

     const { name, price } = result.data;
    response.status(201).json(await addProduct(name, price));
}

export const deleteProduct = async (
  request: Request,
  response: Response
) => {
      const idResult = productIdSchema.safeParse(
    Number(request.params.id)
    );

    if (!idResult.success) {
    return response.status(400).json({
        message: "Invalid product id",
    });
    }

    const id = idResult.data;
    const product = await findProductById(id);
    if (!product) {
        return response.status(404).json({
            message: "Product not found",
        });
    }   
     response.json(await deleteProductById(id)); 
}

export const updateProduct = async (
  request: Request,
  response: Response
) => {
      const idResult = productIdSchema.safeParse(
    Number(request.params.id)
    );

    if (!idResult.success) {
    return response.status(400).json({
        message: "Invalid product id",
    });
    }

    const id = idResult.data;
    const result = createProductSchema.safeParse(
        request.body
        );
        if (!result.success) {
            return response.status(400).json({
                errors: result.error.issues,
            });
        }

     const { name, price } = result.data;
   
  
    const product = await findProductById(id);
    if (!product) {
        return response.status(404).json({
            message: "Product not found",
        });
    }
    response.json(await updateProductById(id, name, price));
}

