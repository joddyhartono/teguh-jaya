import ProductForm from "@/components/admin/product-form";
import useProduct from "@/hooks/use-product";
import { useAppSelector } from "@/store/hooks";

const CreateProductPage = () => {
  const { isLoading, handleCreate } = useProduct();
  const categories = useAppSelector((state) => state.category.categories);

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
