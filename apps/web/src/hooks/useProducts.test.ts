// @vitest-environment jsdom

import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { useProducts } from "./useProducts";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../services/products.api";

vi.mock("../services/products.api", () => ({
  getProducts: vi.fn(),
  createProduct: vi.fn(),
  updateProduct: vi.fn(),
  deleteProduct: vi.fn(),
}));

const mockProducts = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
];

describe("useProducts", () => {
  it("should load products from API", async () => {
    vi.mocked(getProducts).mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
        expect(result.current.products).toEqual(mockProducts);
    });
  });

  it("should add a product", async () => {
  const newProduct = {
    id: 3,
    name: "Keyboard",
    price: 75,
  };

  vi.mocked(getProducts).mockResolvedValue([]);
  vi.mocked(createProduct).mockResolvedValue(newProduct);

  const { result } = renderHook(() => useProducts());

  await waitFor(() => {
    expect(getProducts).toHaveBeenCalled();
  });

  await act(async () => {
    await result.current.addProduct("Keyboard", 75);
  });

  expect(result.current.products).toEqual([newProduct]);

 });
 it("should update a product", async () => {
  const updatedProduct = {
    id: 1,
    name: "Gaming Laptop",
    price: 1200
  };

  vi.mocked(getProducts).mockResolvedValue(mockProducts);

  vi.mocked(updateProduct).mockResolvedValue(updatedProduct);

  const { result } = renderHook(() => useProducts());

  await waitFor(() => {
    expect(result.current.products).toEqual(mockProducts);
  });

  await act(async () => {
    await result.current.editProduct(1, "Gaming Laptop", 1200);
  });

 expect(result.current.products).toEqual([
  updatedProduct,
  mockProducts[1]
]);

 });

 it("should remove a product", async () => {
  vi.mocked(getProducts).mockResolvedValue(mockProducts);
  vi.mocked(deleteProduct).mockResolvedValue(undefined);

  const { result } = renderHook(() => useProducts());

  await waitFor(() => {
    expect(result.current.products).toEqual(mockProducts);
  });

  await act(async () => {
    await result.current.removeProduct(1);
  });

 expect(result.current.products).toEqual([
  mockProducts[1]
]);
});

it("should handle API error when loading products", async () => {
  vi.mocked(getProducts).mockRejectedValue(
    new Error("Failed to fetch products")
  );

  const { result } = renderHook(() => useProducts());

  expect(result.current.products).toEqual([]);
});

it("should keep products unchanged when create fails", async () => {
  vi.mocked(getProducts).mockResolvedValue(mockProducts);

  vi.mocked(createProduct).mockRejectedValue(
    new Error("Failed to create product")
  );

  const { result } = renderHook(() => useProducts());

  await waitFor(() => {
    expect(result.current.products).toEqual(mockProducts);
  });

  await act(async () => {
  await expect(result.current.addProduct("Keyboard", 75)).rejects.toThrow("Failed to create product");
    });
   
    expect(result.current.products).toEqual(mockProducts);
  
});
 

});