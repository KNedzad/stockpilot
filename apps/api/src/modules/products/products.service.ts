import { prisma } from "../../prisma/prisma.js";


export const getAllProducts = async () => {
  return prisma.product.findMany({
    include: {
      category: true,
    },
  });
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
  price: number,
  categoryId?: number | null
) => {
  const newProduct = await prisma.product.create({
    data: {
        name,
        price,
        ...(categoryId !== undefined ? { categoryId } : {})
    },
    include: {
      category: true
    }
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
  price: number,
  categoryId?: number | null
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
             ...(categoryId !== undefined ? { categoryId } : {})
        },
         include: {
            category: true
          }
    });
    return prisma.product.findUnique({
        where: {
            id: id,
        },
         include: {
          category: true
        }
    });
}



