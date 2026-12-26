import { prisma } from "../../prisma/prisma.js";

export const getAllCategories = async () => {

  return prisma.category.findMany();

};

export const createCategory = async (name: string) => {

 const newCategory = await prisma.category.create({
    data: {
        name        
    },
  });   
  return newCategory;
};

export const getCategoryById = async (id: number) => {

    return prisma.category.findUnique({
        where: { id }
    });

};

export const updateCategory = async (
  id: number,
  name: string
) => {
  const category = await prisma.category.findUnique({
    where: { id }
  });

  if (!category) {
    return undefined;
  }

  return prisma.category.update({
    where: { id },
    data: { name }
  });
};

export const deleteCategory = async (id: number) => {
  const category = await prisma.category.findUnique({
    where: { id }
  });

  if (!category) {
    return undefined;
  }

  return prisma.category.delete({
    where: { id }
  });
};


