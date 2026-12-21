import CategoryForm from "@/components/admin/category-form";
import useCategory from "@/hooks/use-category";

const CreateCategoryPage = () => {
  const { isLoading, handleCreate } = useCategory();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-8 p-8">
      <h1 className="font-semibold text-2xl">Tambah Kategori Baru</h1>
      <CategoryForm
        submitLabel="Tambah Kategori Baru"
        onSubmit={handleCreate}
        isLoading={isLoading}
      />
    </div>
  );
};

export default CreateCategoryPage;
