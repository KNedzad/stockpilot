import { describe, it, expect, vi, beforeEach  } from "vitest";
import { getAllProducts, findProductById, addProduct, updateProductById, deleteProductById } from "./products.service.js";
import { prisma } from "../../prisma/prisma.js";


const mockProducts = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
];


vi.mock("../../prisma/prisma.js", () => ({
  prisma: {
    product: {
      findMany: vi.fn(),
      findUnique: vi.fn(), 
      create: vi.fn(), 
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

beforeEach(() => {
  vi.resetAllMocks();
});

it("should return all products", async () => {


vi.mocked(prisma.product.findMany)
  .mockResolvedValue(mockProducts);
 
  const result = await getAllProducts();

  expect(result).toEqual(mockProducts);

});


it("should return one product", async () => {
  vi.mocked(prisma.product.findUnique)
    .mockResolvedValue(mockProducts[0]);

  const result = await findProductById(1);

  expect(result).toEqual(mockProducts[0]);

  expect(prisma.product.findUnique).toHaveBeenCalledWith({
    where: {
      id: 1,
    },
  });
});
it("should return null when product does not exist", async () => {

  vi.mocked(prisma.product.findUnique)
  .mockResolvedValue(null);

  const result = await findProductById(999);

  expect(result).toBeNull();

});

it("should create a product", async () => {

  const newProduct = {
    id: 3,
    name: "Monitor",
    price: 250,
  };
    vi.mocked(prisma.product.create)
    .mockResolvedValue(newProduct);
    
  const result = await addProduct("Monitor", 250);

  expect(result).toEqual(newProduct);
  expect(prisma.product.create).toHaveBeenCalledWith({
  data: {
        name: "Monitor",
        price: 250,
        },
    });

});
it("should update a product", async () => {
  const updateProduct = {
    id: 5,
    name: "Monitor",
    price: 250,
  };

  vi.mocked(prisma.product.findUnique)
    .mockResolvedValueOnce(updateProduct)
    .mockResolvedValueOnce(updateProduct);

  vi.mocked(prisma.product.update)
    .mockResolvedValue(updateProduct);

  const result = await updateProductById(5, "Monitor", 250);

  expect(result).toEqual(updateProduct);

  expect(prisma.product.update).toHaveBeenCalledWith({
    where: {
      id: 5,
    },
    data: {
      name: "Monitor",
      price: 250,
    },
  });
});

it("should delete a product", async () => {
  const product = {
    id: 5,
    name: "Monitor",
    price: 250,
  };

  vi.mocked(prisma.product.findUnique)
    .mockResolvedValue(product);

  vi.mocked(prisma.product.delete)
    .mockResolvedValue(product);

  const result = await deleteProductById(5);

  expect(result).toEqual(product);
  
  expect(prisma.product.findUnique).toHaveBeenCalledWith({
    where: {
      id: 5,
    },
  });

  expect(prisma.product.delete).toHaveBeenCalledWith({
    where: {
      id: 5,
    },
  });
});

it("should not delete a product that does not exist", async () => {

    vi.mocked(prisma.product.findUnique)
        .mockResolvedValue(null);

    const result = await deleteProductById(999);

    expect(result).toBeUndefined();

    expect(prisma.product.delete).not.toHaveBeenCalled();

});

it("should not update a product that does not exist", async () => {

    vi.mocked(prisma.product.findUnique)
        .mockResolvedValue(null);

    const result = await updateProductById(999, "Monitor", 250);

    expect(result).toBeUndefined();

    expect(prisma.product.update).not.toHaveBeenCalled();

});