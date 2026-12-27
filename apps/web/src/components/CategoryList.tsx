import type { Category } from "../types/Category";

interface CategoryListProps {
  categories: Category[];
  onDelete: (id: number) => void;
  onEdit: (category: Category) => void;
}

const CategoryList = ({ 
    categories,
     onDelete, onEdit }: CategoryListProps) => {
  return (
    <div>
      <h3>Categories</h3>

      {categories.map((category) => (
        <div key={category.id}>
          <h5>{category.name}</h5>
          <button onClick={() => onDelete(category.id)}>
            Delete
          </button>
          <button onClick={() => onEdit(category)}>
            Edit
          </button>

        </div>
      ))}
    </div>
  );
};

export default CategoryList;