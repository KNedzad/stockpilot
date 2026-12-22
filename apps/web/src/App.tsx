import { useState } from "react";
import { Header }  from "./components/Header";
import { Sidebar }  from "./components/Sidebar";
import "./App.css";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import { useProducts } from "./hooks/useProducts";
import type { Product } from "./types/Product";
import { validateProduct } from "./validators/product.validator";

function App() {
  
  const { products, removeProduct, addProduct, editProduct } = useProducts();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

 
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
   await addProduct(name, Number(price));
      setName("");
      setPrice("");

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
    await editProduct(editingId, name, Number(price)); 

    setEditingId(null);
    setName("");
    setPrice("");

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
      <Header title="StockPilot Dashboard" />

      <div className="layout">
        <Sidebar />

        <main>
          <p>Welcome to StockPilot</p>
         
          <p>Total products: {products.length}</p>
          
          <div>           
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
            />        
            <h2>Products</h2>
            <ProductList
              products={products}
              onDelete={handleDeleteProduct}
              onEdit={handleEditProduct}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
