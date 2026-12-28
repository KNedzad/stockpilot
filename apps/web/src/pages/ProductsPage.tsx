import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/Product";
import { validateProduct } from "../validators/product.validator";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import { useCategories } from "../hooks/useCategories";


const ProductsPage = () => {
const { products, removeProduct, addProduct, editProduct } = useProducts();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const { categories } = useCategories();
  const [categoryId, setCategoryId] = useState<string>("");

const handleAddProduct = async () => {
  if (isLoading) return;
const validationError = validateProduct(name, Number(price));

if (validationError) {
  setError(validationError);
  setSuccess("");
  return;
}

  setIsLoading(true);

  try {
   await addProduct(name, Number(price), categoryId === "" ? null : Number(categoryId));
      setName("");
      setPrice("");
      setCategoryId("");

      setSuccess("Product successfully created!");
      setError("");
  } catch (error) {  
    console.error(error);
    setError("Failed to create product!");
    setSuccess("");
  } finally {
    setIsLoading(false);
  }
};
const handleDeleteProduct = async (id: number) => {

  const confirmed = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmed) {
    return;
  }

  try {
  await removeProduct(id);

  setSuccess("Product successfully deleted!");
  setError("");

} catch (error) {
  console.error(error);
  setError("Failed to delete product!");
  setSuccess("");
}
};

const handleEditProduct = (product: Product) => {

  setEditingId(product.id);
  setName(product.name);
  setPrice(product.price.toString());
  setCategoryId(product.categoryId?.toString() ?? "");

};
const handleUpdateProduct = async () => {
  if (editingId === null || isLoading) return;

  const validationError = validateProduct(name, Number(price));

    if (validationError) {
      setError(validationError);
      setSuccess("");
      return;
    }

  setIsLoading(true);

  try {
    await editProduct(editingId, name, Number(price),  categoryId === "" ? null : Number(categoryId)); 

    setEditingId(null);
    setName("");
    setPrice("");
    setCategoryId("");

    setSuccess("Product successfully updated!");
    setError("");

  } catch (error) {
    console.error("Update error:", error);

    setError("Failed to update product!");
    setSuccess("");

  } finally {
    setIsLoading(false);
  }
};
const handleCancelEdit = () => {
  setEditingId(null);
  setName("");
  setPrice("");
  setError("");
  setSuccess("");
};

 return (
  <div>
    <h2>Products</h2>

    <p>Total products: {products.length}</p>

    <ProductForm
      name={name}
      price={price}
      setName={setName}
      setPrice={setPrice}
      editingId={editingId}
      isLoading={isLoading}
      onAdd={handleAddProduct}
      onUpdate={handleUpdateProduct}
      onCancel={handleCancelEdit}
      success={success}
      error={error}
      categories={categories}
      categoryId={categoryId}
      setCategoryId={setCategoryId}

    />

    <ProductList
      products={products}
      onDelete={handleDeleteProduct}
      onEdit={handleEditProduct}
    />
  </div>
);
};

export default ProductsPage;

