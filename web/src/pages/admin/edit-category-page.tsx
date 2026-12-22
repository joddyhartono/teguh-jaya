import CategoryForm, {
  CategoryFormSkeleton,
} from "@/components/admin/category-form";
import useCategory from "@/hooks/use-category";
import { Navigate, useParams } from "react-router";

const EditCategoryPage = () => {
  const { id } = useParams();
  const { category, isLoading, handleUpdate } = useCategory(id);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-8 p-8">
      <h1 className="font-semibold text-2xl">Ubah Kategori</h1>
      {isLoading ? (
        <CategoryFormSkeleton />
      ) : category ? (
        <CategoryForm
          submitLabel="Ubah Kategori"
          onSubmit={(data) => handleUpdate(data, category.id)}
          isLoading={isLoading}
          category={category}
        />
      ) : (
        <Navigate to="/admin/dashboard" replace={true} />
      )}
    </div>
  );
};

export default EditCategoryPage;
