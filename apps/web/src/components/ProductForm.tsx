
import type { Category } from "../types/Category";
interface ProductFormProps {
  name: string;
  price: string;
  editingId: number | null;
  isLoading: boolean;
  success: string;
  error: string;
  setName: (value: string) => void;
  setPrice: (value: string) => void;
  onAdd: () => void;
  onUpdate: () => void;
  onCancel: () => void;
  categories: Category[];
  categoryId: string;
  setCategoryId: (value: string) => void;
}
const ProductForm = ({ name,  price,  setName, setPrice, editingId, isLoading, success, error,
  onAdd, onUpdate, onCancel, categories,
  categoryId,
  setCategoryId, }: ProductFormProps) => {
  return (
    <div>
        <h3>Product Form</h3>

        <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
        />

        <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
        />
        <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            >
            <option value="">Uncategorized</option>

            {categories.map((category) => (
                <option key={category.id} value={category.id}>
                {category.name}
                </option>
            ))}
            </select>
        {editingId === null ? (
            <button onClick={onAdd} disabled={isLoading}>
                Add Product
            </button>
            ) : (
            <>
                <button onClick={onUpdate} disabled={isLoading}>
                Update Product
                </button>

                <button onClick={onCancel} disabled={isLoading}>
                Cancel Edit
                </button>
            </>
        )}
           {error && <p className="red">{error}</p>}
           {success && <p className="green">{success}</p>}
    </div>
  );
};

export default ProductForm;