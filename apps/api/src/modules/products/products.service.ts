import { products } from "./products.data.js";
import { prisma } from "../../prisma/prisma.js";




export const getAllProducts = async () => {
  return prisma.product.findMany();
};

export const findProductById = async (
  id: number
) => { 
    return prisma.product.findUnique({
      where: {
        id: id,
      },
    });
 }

export const addProduct = async (
  name: string,
  price: number
) => {
  const newProduct = await prisma.product.create({
    data: {
        name,
        price,
    },
  });   
  return newProduct;
}

export const deleteProductById = async (
  id: number
    ) => {
        const product = await prisma.product.findUnique({
            where: {
                id: id,
            },
        });
        if (!product) {
            return undefined;
        }   

        await prisma.product.delete({
            where: {
                id: id,
            },
        });
        return product; 
}

export const updateProductById = async (
  id: number,
  name: string,
    price: number
) => {
    const product = await prisma.product.findUnique({
        where: {    
            id: id,
        },
    });
    if (!product) {
        return undefined;
    }
    await prisma.product.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            price: price,
        },
    });
    return prisma.product.findUnique({
        where: {
            id: id,
        },
    });
}


// export const updateProductById = (
//     id: number,
//     name: string,
//     price: number
  
// ) => {   
//   const product = products.find(
//   (product) => product.id === id);
 
//   if (!product) {
//     return undefined;
//   }

//   product.name = name;
//   product.price = price;

//   return product;    
// };



