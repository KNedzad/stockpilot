import { useState, useEffect } from "react";
import { Header }  from "./components/Header";
import { Sidebar }  from "./components/Sidebar";
import "./App.css";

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
  fetch("http://localhost:3000/products")
    .then((response) => response.json())
    .then((data) => {
    setProducts(data);
    })
    .catch((error) => {
      console.error("API Error:", error);
    });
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
    const response = await fetch("http://localhost:3000/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
   body: JSON.stringify({ name, price })
  });
   const newProduct = await response.json();
   setProducts((prevProducts) => [...prevProducts,
   newProduct
    ]);
  
  setName("");
  setPrice("");  
  setSuccess("Product successfully created!");
  setError("");
  setIsLoading(false);
  console.log(response.status);

  } catch (error) {
    console.error("Error:", error);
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
 
  const response = await fetch("http://localhost:3000/products/" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },   
  });
  if (response.ok) {
  setProducts((prevProducts) =>
    prevProducts.filter((product) => product.id !== id)
  );

  setSuccess("Product successfully deleted!");
  setError("");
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
    const response = await fetch(
      `http://localhost:3000/products/${editingId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          price: Number(price),
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update product!");
    }

    const updatedProduct: Product = await response.json();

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
           
            <h3>Add New Product</h3>
            <input type="text" value={name}
            onChange={(e) => setName(e.target.value)} placeholder="Product Name"/>
            <input type="number" value={price}
            onChange={(e) => setPrice(Number(e.target.value))} placeholder="Price"/>
            {editingId === null ? (
                  <button onClick={handleAddProduct} disabled={isLoading}>
                    Add Product
                  </button>
                ) : (
                  <button onClick={handleUpdateProduct} disabled={isLoading}>
                    Update Product
                  </button>
                  
                )
            }
            {editingId !== null && (<button onClick={handleCancelEdit}>
                Cancel Edit
              </button>)
            }
            {error && <p className="red">{error}</p>}
            {success && <p className="green">{success}</p>}

            {products.map((product) => (
              <div key={product.id}>
                <h5>{product.name}</h5>
                <p>Price: € {product.price.toFixed(2)}</p>
                <button onClick={() => handleDeleteProduct(product.id)}>
                  Delete
                </button>
                <button onClick={() => handleEditProduct(product)}>
                  Edit
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
