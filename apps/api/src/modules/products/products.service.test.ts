import { describe, it, expect, vi } from "vitest";
import { getAllProducts, findProductById } from "./products.service.js";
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
    },
  },
}));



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