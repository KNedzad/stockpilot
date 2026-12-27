interface CategoryFormProps {
  name: string;
  setName: (value: string) => void;
  onAdd: () => void;
  isLoading: boolean;
  editingId: number | null;
  onUpdate: () => void;
  onCancel: () => void;
}
const CategoryForm = ({
  name,
  setName,
  onAdd,
  isLoading,
  editingId,
  onUpdate,
  onCancel

}: CategoryFormProps) => {

 return (
    <div>
        <h3>Add Category</h3>

        <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Category name"
        />

        {editingId === null ? (
            <button onClick={onAdd} disabled={isLoading}>
                Add Category
            </button>
            ) : (
            <>
                <button onClick={onUpdate} disabled={isLoading}>
                Update Category
                </button>

                <button onClick={onCancel} disabled={isLoading}>
                Cancel Edit
                </button>
            </>
            )}
    </div>
    );
};

export default CategoryForm;