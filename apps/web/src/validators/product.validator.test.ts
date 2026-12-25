import { describe, it, expect } from "vitest";
import { validateProduct } from "./product.validator";

describe("Product validation", () => {

  it("should accept a valid product", () => {
    const result = validateProduct("Laptop", 999);

  

    expect(result).toBeNull();
  });

  it("should reject a product with a short name", () => {
    const result = validateProduct("AB", 100);

    expect(result).toBe("Product name must have at least 3 characters!");

    });

    it("should reject a product with zero price", () => {
    const result = validateProduct("Laptop", 0);

    expect(result).toBe("Price must be greater than 0!");
  });

    it("should reject a product with negative price", () => {
    const result = validateProduct("Laptop", -50);

    expect(result).toBe("Price must be greater than 0!");
    }); 
});
