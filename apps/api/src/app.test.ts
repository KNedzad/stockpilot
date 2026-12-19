import { it, expect, vi } from "vitest";
import request from "supertest";
import app from "./app.js";
import {getAllProducts, findProductById, addProduct, updateProductById, deleteProductById} from "./modules/products/products.service.js";
import { response } from "express";


const mockProducts = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
];

vi.mock("./modules/products/products.service.js", () => ({
  getAllProducts: vi.fn(),
  findProductById: vi.fn(),
  addProduct: vi.fn(),
  updateProductById: vi.fn(),
  deleteProductById: vi.fn(),
}));

it("should return 200 for GET /products", async () => {

    vi.mocked(getAllProducts)
    .mockResolvedValue(mockProducts);
    const response = await request(app).get("/products");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockProducts);

    const products = response.body;
    expect(products).toBeInstanceOf(Array);

});

it("should return one product by id", async () => {
  vi.mocked(findProductById)
  .mockResolvedValue(mockProducts[0]);
    const response = await request(app).get("/products/1");
    expect(response.status).toBe(200);    
    expect(response.body).toHaveProperty("id", 1);
    expect(response.body).toHaveProperty("name", "Laptop");
    expect(response.body).toHaveProperty("price", 999);  


});

it("should create a product", async () => {
    vi.mocked(addProduct)
    .mockResolvedValue({name: "Monitor", price: 250,});
 const response = await request(app)
  .post("/products")
  .send({
    name: "Monitor",
    price: 250,
  });


expect(response.status).toBe(201);  
   expect(response.body).toEqual({
    name: "Monitor",
    price: 250,
  });
   expect(addProduct).toHaveBeenCalledWith(
  "Monitor",
  250
);

});

it("should update a product", async () => {
  const updatedProduct = {
    id: 1,
    name: "Laptop Updated",
    price: 1200,
  };

  vi.mocked(findProductById)
    .mockResolvedValue(mockProducts[0]);

  vi.mocked(updateProductById)
    .mockResolvedValue(updatedProduct);

  const response = await request(app)
    .put("/products/1")
    .send({
      name: "Laptop Updated",
      price: 1200,
    });

  expect(response.status).toBe(200);

  expect(response.body).toEqual(updatedProduct);

  expect(updateProductById).toHaveBeenCalledWith(
    1,
    "Laptop Updated",
    1200
  );
});

it("should delete a product", async () => {

  const product = mockProducts[0];

  vi.mocked(deleteProductById)
    .mockResolvedValue(product);

  const response = await request(app)
    .delete("/products/1");

  expect(response.status).toBe(200);

  expect(response.body).toEqual(product);

  expect(deleteProductById).toHaveBeenCalledWith(1);

});

it("should return 400 for invalid product data", async () => {
     const response = await request(app)
  .post("/products")
  .send({
    name: "Monitor",
    price: -250,
  });
 
    expect(response.status).toBe(400);
    expect(addProduct).not.toHaveBeenCalled();
});

it("should return 404 when product does not exist", async () => {

  vi.mocked(findProductById)
  .mockResolvedValue(null);

  const response = await request(app).get("/products/999");

  expect(response.status).toBe(404);
});