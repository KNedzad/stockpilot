import type { Product } from "../types/Product";
 
interface ProductListProps {
  products: Product[];
  onDelete: (id: number) => void;
  onEdit: (product: Product) => void;
}
const ProductList = ({
  products,
  onDelete,
  onEdit
}: ProductListProps) => {
  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h5>{product.name}</h5>
          <p>Price: € {product.price.toFixed(2)}</p>
          <p>Category: {product.category?.name ?? "Uncategorized"}</p>
 
          <button onClick={() => onDelete(product.id)}>
            Delete
          </button>
 
          <button onClick={() => onEdit(product)}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
};
 
export default ProductList;