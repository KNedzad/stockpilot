import { useState, useEffect } from "react";
import { Header }  from "./components/Header";
import { Sidebar }  from "./components/Sidebar";
import "./App.css";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import { getProducts, createProduct, updateProduct, deleteProduct } from "./services/products.api";

type Product = {
  id: number;
  name: string;
  price: number;
}; 

function App() {
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  }, []);

const handleAddProduct = async () => {
  if (isLoading) return;
  if (name.trim().length < 3) {
    setError("Product name must have at least 3 characters!");
    setSuccess("");
    return;
  }
  if (Number(price) <= 0) {
    setError("Price must be greater than 0!");
    setSuccess("");
    return;
  }
  setIsLoading(true);

  try {
    const newProduct = await createProduct(name, Number(price));

      setProducts((prevProducts) => [...prevProducts, newProduct]);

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
    await deleteProduct(id);

    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );

    setSuccess("Product successfully deleted!");
    setError("");

  } catch (error) {
    console.error("Delete error:", error);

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

  // Validacija
  if (name.trim().length < 3) {
    setError("Product name must have at least 3 characters!");
    setSuccess("");
    return;
  }

  if (Number(price) <= 0) {
    setError("Price must be greater than 0!");
    setSuccess("");
    return;
  }

  setIsLoading(true);

  try {
    
  const updatedProduct = await updateProduct(editingId, name, Number(price));

    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );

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
          <p>Products count: {count}</p>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>Decrement</button>
          <p>Total products: {products.length}</p>
          <h2>Products</h2>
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
