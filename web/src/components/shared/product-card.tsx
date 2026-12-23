import { toImageSrc } from "@/lib/utils";
import type { Product } from "@/types/product";
import { Button, buttonVariants } from "../ui/button";
import { SquarePen, Trash } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { Link } from "react-router";

type ProductCardProps = {
  product: Product;
  onDelete: (id: string) => void;
};

const ProductCard = ({ product, onDelete }: ProductCardProps) => {
  return (
    <div className="flex flex-col gap-4 justify-between items-center bg-card p-4">
      <img
        src={toImageSrc(product.image)}
        alt={product.name}
        className="h-56 w-56 object-cover"
      />
      <h3 className="font-semibold">{product.name}</h3>
      <div className="flex flex-1 gap-2 justify-between items-center">
        <Link
          className={buttonVariants()}
          to={`/admin/products/${product.id}/edit`}
        >
          <SquarePen />
        </Link>
        <Button className="cursor-pointer" onClick={() => onDelete(product.id)}>
          <Trash />
        </Button>
      </div>
    </div>
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 justify-between items-center bg-card p-4">
      <Skeleton className="h-56 w-56" />
      <Skeleton className="h-6 w-24" />
      <div className="flex flex-1 gap-2 justify-between items-center">
        <Skeleton className="h-9 w-10" />
        <Skeleton className="h-9 w-10" />
      </div>
    </div>
  );
};

export default ProductCard;
