import ProductForm from "@/components/admin/product-form";
import useCategories from "@/hooks/use-categories";
import useProduct from "@/hooks/use-product";

const CreateProductPage = () => {
  const { isLoading, handleCreate } = useProduct();
  const { categories } = useCategories();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-2xl font-semibold">Tambah Produk Baru</h1>
      <ProductForm
        submitLabel="Buat Produk"
        onSubmit={handleCreate}
        isLoading={isLoading}
        categories={categories}
      />
    </div>
  );
};

export default CreateProductPage;
