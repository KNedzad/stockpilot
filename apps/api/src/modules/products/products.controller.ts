import { Request, Response } from "express";
import { getAllProducts, findProductById, addProduct, deleteProductById, updateProductById, } from "./products.service.js";
import { request } from "node:http";

export const getProducts = async (
  _request: Request,
  response: Response
) => {
   const products = await getAllProducts();

  response.json(products);  
};
export const getProductsById = (
  request: Request,
  response: Response
) => {
    
   const id = Number(request.params.id);
   if (Number.isNaN(id) || !Number.isInteger(id)){
     return response.status(400).json({
     message: "400 Bad Request",
    });
   }
   const product = findProductById(id);
    if (!product) {
    return response.status(404).json({
      message: "Product not found",
    });
  }
   response.json(product);  
};
export const createProduct = (
  request: Request,
  response: Response
) => {
  const { name, price } = request.body;

  const product = addProduct(
    name,
    price
  );

  response.status(201).json(product);
};

export const deleteProduct = (
  request: Request,
  response: Response
) => {
 const id = Number(request.params.id);
   if (Number.isNaN(id)){
     return response.status(400).json({
     message: "400 Bad Request",
    });
   }
   
   const product = deleteProductById(id);
    if (!product) {
    return response.status(404).json({
      message: "Product not found",
    });
  }
   response.json(product);
};

export const updateProduct = (
  request: Request,
  response: Response
) => {
 const id = Number(request.params.id);
   if (Number.isNaN(id)){
     return response.status(400).json({
     message: "Invalid product id",
    });
   }
   const { name, price } = request.body;
   const product = updateProductById(
    id,
    name,
    price
   );
    if (!product) {
    return response.status(404).json({
      message: "Product not found",
    });
  }
   response.json(product);
};