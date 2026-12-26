import type { Category } from "../types/Category";

interface CategoryListProps {
  categories: Category[];
}

const CategoryList = ({ categories }: CategoryListProps) => {
  return (
    <div>
      <h3>Categories</h3>

      {categories.map((category) => (
        <div key={category.id}>
          <h5>{category.name}</h5>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;