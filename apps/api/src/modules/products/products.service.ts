import { products } from "./products.data.js";
import { prisma } from "../../prisma/prisma.js";




export const getAllProducts = async () => {
  return prisma.product.findMany();
};

export const findProductById = (
  id: number
) => {   
  return products.find(
    (product) => product.id === id
  );
};

export const addProduct = (
  name: string,
  price: number
) => {
  // ovde ide logika
  const ids = products.map(
  (product) => product.id);

  const maxId = Math.max(...ids);
  const newId = maxId + 1;
  const newProduct = {
    id: maxId + 1,
    name,
    price,
  };

  products.push(newProduct);
  return newProduct;
};

export const deleteProductById = (
     id: number
) => {   
const product = products.find(
  (product) => product.id === id);

const index = products.findIndex(
  (product) => product.id === id);

products.splice(index, 1);

return product;   
};

export const updateProductById = (
    id: number,
    name: string,
    price: number
  
) => {   
  const product = products.find(
  (product) => product.id === id);
 
  if (!product) {
    return undefined;
  }

  product.name = name;
  product.price = price;

  return product;

    
};



