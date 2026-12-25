// @vitest-environment jsdom

import ProductForm from "./ProductForm";
import { describe, it, expect, vi, afterEach } from "vitest";
import {render, screen, fireEvent, cleanup} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

afterEach(() => {
  cleanup();
});

describe("ProductForm", () => {
  it("should display Add Product button", () => {

    render(
      <ProductForm
        name=""
        price=""
        setName={vi.fn()}
        setPrice={vi.fn()}
        editingId={null}
        isLoading={false}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error=""
      />
    );
    
    screen.getByRole("button", { name: "Add Product" })
    expect(screen.getByRole("button", { name: "Add Product" })).toBeTruthy();
    
  });

  it("should display Update Product button when editing", () => {
    render(
        <ProductForm
        name="Laptop"
        price="999"
        setName={vi.fn()}
        setPrice={vi.fn()}
        editingId={1}
        isLoading={false}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error=""
        />
    );

    screen.getByRole("button", { name: "Update Product" });
     expect(screen.getByRole("button", { name: "Update Product" })).toBeTruthy();
     expect(screen.queryByRole("button", { name: "Add Product" })).toBeNull();

 });

 it("should call onAdd when Add Product is clicked", () => {
  const mockAdd = vi.fn();

  render(
    <ProductForm
      name="Laptop"
      price="999"
      setName={vi.fn()}
      setPrice={vi.fn()}
      editingId={null}
      isLoading={false}
      onAdd={mockAdd}
      onUpdate={vi.fn()}
      onCancel={vi.fn()}
      success=""
      error=""
    />
  );

  const button = screen.getByRole("button", {name: "Add Product",});
  fireEvent.click(button);
  expect(mockAdd).toHaveBeenCalledTimes(1);
});

it("should call onUpdate when Update Product is clicked", () => {
  const mockUpdate = vi.fn();

  render(
    <ProductForm
      name="Laptop"
      price="999"
      setName={vi.fn()}
      setPrice={vi.fn()}
      editingId={1}
      isLoading={false}    
      onUpdate={mockUpdate}      
      onCancel={vi.fn()}
      success=""
      error=""
    />
  );

  const button = screen.getByRole("button", { name: "Update Product" })

  fireEvent.click(button);
  expect(mockUpdate).toHaveBeenCalledTimes(1);
});

it("should call onCancel when Cancel Edit is clicked", () => {
  const mockCancel = vi.fn();

   render(
    <ProductForm
      name="Laptop"
      price="999"
      setName={vi.fn()}
      setPrice={vi.fn()}
      editingId={1}
      isLoading={false}    
      onUpdate={vi.fn()}      
      onCancel={mockCancel}
      success=""
      error=""
    />
  );

   const button = screen.getByRole("button", { name: "Cancel Edit" })
    fireEvent.click(button);
    expect(mockCancel).toHaveBeenCalledTimes(1);
});
it("should disable Add Product button while loading", () => {
 
  render(
      <ProductForm
        name=""
        price=""
        setName={vi.fn()}
        setPrice={vi.fn()}
        editingId={null}
        isLoading={true}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error=""
      />
    );

 const button = screen.getByRole("button", { name: "Add Product" })

  fireEvent.click(button);
  expect(button).toBeDisabled();

});

it("should display success message", () => {

   render(
      <ProductForm
        name=""
        price=""
        setName={vi.fn()}
        setPrice={vi.fn()}
        editingId={null}
        isLoading={true}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success="Product successfully created!"
        error=""
      />
    );

   expect(screen.getByText("Product successfully created!")).toBeInTheDocument();
});

it("should display error message", () => {

   render(
      <ProductForm
        name=""
        price=""
        setName={vi.fn()}
        setPrice={vi.fn()}
        editingId={null}
        isLoading={true}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error="Price must be greater than 0!"
      />
    );

   expect(screen.getByText("Price must be greater than 0!")).toBeInTheDocument();

});
it("should display product name in input", () => {

   render(
      <ProductForm
        name="Laptop"
        price="999"
        setName={vi.fn()}
        setPrice={vi.fn()}
        editingId={null}
        isLoading={true}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error=""
      />
    );

  
     expect(screen.getByDisplayValue("Laptop")).toBeInTheDocument();

});
it("should call setName when product name changes", () => {
  const mockSetName = vi.fn();

  render(
      <ProductForm
        name=""
        price=""
        setName={mockSetName}
        setPrice={vi.fn()}
        editingId={null}
        isLoading={true}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error=""
      />
    );

  // Simuliraj unos

  const input = screen.getByPlaceholderText("Product name");
  fireEvent.change(input, {
  target: { value: "Laptop" }});
  expect(mockSetName).toHaveBeenCalledWith("Laptop");
});
it("should call setPrice when product price changes", () => {
  const mockSetPrice = vi.fn();
    render(
      <ProductForm
        name=""
        price=""
        setName={vi.fn()}
        setPrice={mockSetPrice}
        editingId={null}
        isLoading={true}
        onAdd={vi.fn()}
        onUpdate={vi.fn()}
        onCancel={vi.fn()}
        success=""
        error=""
      />
    );
  const input = screen.getByPlaceholderText("Price");
  
    fireEvent.change(input, {
     target: { value: "250" }
    });

   expect(mockSetPrice).toHaveBeenCalledWith("250");
});
});