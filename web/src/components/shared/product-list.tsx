import type { Product } from "@/types/product";
import ProductCard from "./product-card";

type ProductListProps = {
  products: Product[];
  onDelete: (id: string) => void;
};

const ProductList = ({ products, onDelete }: ProductListProps) => {
  if (products.length === 0) {
    return <p className="text-muted-foreground">Belum ada produk.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default ProductList;
