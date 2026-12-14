import { useAppSelector } from "@/store/hooks";
import useProducts from "@/hooks/use-products";
import ProductList from "./product-list";
import { ProductCardSkeleton } from "./product-card";
import { Link } from "react-router";
import { buttonVariants } from "../ui/button";

const ProductSection = () => {
  const token = useAppSelector((state) => state.auth.token);
  const { products, isLoading, handleDelete } = useProducts();

  return (
    <section className="flex flex-col gap-4 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Produk</h2>
        {token && (
          <Link to="/admin/products/create" className={buttonVariants()}>
            Buat Produk
          </Link>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <ProductList products={products} onDelete={handleDelete} />
      )}
    </section>
  );
};

export default ProductSection;
