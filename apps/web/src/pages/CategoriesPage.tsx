import CategoryList from "../components/CategoryList";
import { useCategories } from "../hooks/useCategories";
import { useState } from "react";
import CategoryForm from "../components/CategoryForm";
import type { Category } from "../types/Category";

const CategoriesPage = () => {
const { categories, addCategory, removeCategory, editCategory } = useCategories();

const [name, setName] = useState("");
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const [editingId, setEditingId] = useState<number | null>(null);

const handleAddCategory = async () => {
  if (isLoading) return;

  if (name.trim().length < 3) {
    setError("Category name must have at least 3 characters!");
    setSuccess("");
    return;
  }

  setIsLoading(true);

  try {
    await addCategory(name.trim());

    setName("");
    setSuccess("Category successfully created!");
    setError("");

  } catch (error) {
    console.error(error);
    setError("Failed to create category!");
    setSuccess("");

  } finally {
    setIsLoading(false);
  }
};

const handleDeleteCategory = async (id: number) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this category? Products will remain uncategorized."
  );

  if (!confirmed) return;

  try {
    await removeCategory(id);

    setSuccess("Category successfully deleted!");
    setError("");

  } catch (error) {
    console.error(error);
    setError("Failed to delete category!");
    setSuccess("");
  }
};
const handleEditCategory = (category: Category) => {
  setEditingId(category.id);
  setName(category.name);
};
const handleUpdateCategory = async () => {
  if (editingId === null || isLoading) return;

  if (name.trim().length < 3) {
    setError("Category name must have at least 3 characters!");
    setSuccess("");
    return;
  }

  setIsLoading(true);

  try {
    await editCategory(editingId, name.trim());

    setEditingId(null);
    setName("");

    setSuccess("Category successfully updated!");
    setError("");

  } catch (error) {
    console.error("Update category error:", error);

    setError("Failed to update category!");
    setSuccess("");

  } finally {
    setIsLoading(false);
  }
};
const handleCancelEdit = () => {
  setEditingId(null);
  setName("");
  setError("");
  setSuccess("");
};
  return (
    <div>
      <h2>Categories</h2>
      <CategoryForm
        name={name}
        setName={setName}
        onAdd={handleAddCategory}
        isLoading={isLoading}
        editingId={editingId}
        onUpdate={handleUpdateCategory}
        onCancel={handleCancelEdit}
        />
        {error && <p className="red">{error}</p>}
        {success && <p className="green">{success}</p>}
        <CategoryList
        categories={categories}
        onDelete={handleDeleteCategory}
        onEdit={handleEditCategory}
        />
    </div>
  );
};

export default CategoriesPage;