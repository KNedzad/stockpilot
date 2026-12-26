import CategoryList from "../components/CategoryList";
import { useCategories } from "../hooks/useCategories";

const CategoriesPage = () => {
  const { categories } = useCategories();

  return (
    <div>
      <h2>Categories</h2>
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;