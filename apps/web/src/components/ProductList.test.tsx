// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import ProductList from "./ProductList";

afterEach(() => {
  cleanup();
});

const mockProducts = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
];

describe("ProductList", () => {
  it("should display products", () => {

    render(
      <ProductList
        products={mockProducts}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    
     expect(screen.getByText("Laptop")).toBeInTheDocument();
     expect(screen.getByText("Mouse")).toBeInTheDocument();
  });


it("should call onDelete with correct product ID", () => {
  const mockDelete = vi.fn();

 render(
  <ProductList
    products={mockProducts}
    onDelete={mockDelete}
    onEdit={vi.fn()}
  />
);

const buttons = screen.getAllByRole("button", { name: "Delete" });

 fireEvent.click(buttons[0]);

 expect(mockDelete).toHaveBeenCalledWith(1);
  
});
it("should call onEdit with correct product", () => {
  const mockEdit = vi.fn();

 render(
  <ProductList
    products={mockProducts}
    onDelete={vi.fn()}
    onEdit={mockEdit}
  />
);

    const buttons = screen.getAllByRole("button", {
    name: "Edit"
    });
    fireEvent.click(buttons[0]);

  expect(mockEdit).toHaveBeenCalledWith(mockProducts[0]);
});

it("should render no products when list is empty", () => {

  render(
    <ProductList
      products={[]}
      onDelete={vi.fn()}
      onEdit={vi.fn()}
    />
  );

  expect(
  screen.queryAllByRole("button", { name: "Delete" })
).toHaveLength(0);

});
});