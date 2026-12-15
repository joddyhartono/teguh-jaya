import ProductForm, {
  ProductFormSkeleton,
} from "@/components/admin/product-form";
import useProduct from "@/hooks/use-product";
import { useAppSelector } from "@/store/hooks";
import { Navigate, useParams } from "react-router";

const EditProductPage = () => {
  const { id } = useParams();
  const { product, isLoading, handleUpdate } = useProduct(id);
  const categories = useAppSelector((state) => state.category.categories);

  console.log({ id, isLoading, product });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-2xl font-semibold">Ubah Produk</h1>
      {isLoading ? (
        <ProductFormSkeleton />
      ) : product ? (
        <ProductForm
          submitLabel="Ubah Produk"
          onSubmit={(data) => handleUpdate(data, product.id)}
          isLoading={isLoading}
          categories={categories}
          product={product}
        />
      ) : (
        <Navigate to="/admin/dashboard" replace={true} />
      )}
    </div>
  );
};

export default EditProductPage;
