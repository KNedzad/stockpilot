import { describe, it, expect } from "vitest";
import { createProductSchema, productIdSchema } from "./product.validator.js";

describe("Product validation", () => {

  it("should accept a valid product", () => {

    const result = createProductSchema.safeParse({
      name: "Laptop",
      price: 999,
    });

    expect(result.success).toBe(true);

  });

});

it("should reject a product with a short name", () => {
    
    const result = createProductSchema.safeParse({
      name: "La",
      price: 999,
       });

    expect(result.success).toBe(false);
    });

it("should reject a product with a negative price", () => {
    
    const result = createProductSchema.safeParse({
      name: "Laptop",
      price: -99,
       });

    expect(result.success).toBe(false);
});
it("should trim whitespace from product name", () => {
    
    const result = createProductSchema.safeParse({
    
      name: "   Laptop   ",
      price: 991,
       });

  expect(result.data?.name).toBe("Laptop");
});

describe("Product ID validation", () => {

  it("should accept a valid product ID", () => {
    const result = productIdSchema.safeParse(5);

    expect(result.success).toBe(true);
  });

});

describe("Product ID validation", () => {
    it("should reject a negative product ID", () => {

        const result = productIdSchema.safeParse(-1);
     expect(result.success).toBe(false);
  });

});
describe("Product ID validation", () => {
    it("should reject decimal ID", () => {

        const result = productIdSchema.safeParse(5.5);
     expect(result.success).toBe(false);
  });

});
