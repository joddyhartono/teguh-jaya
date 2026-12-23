import type { Category } from "@/types/category";
import { Button, buttonVariants } from "../ui/button";
import { SquarePen, Trash } from "lucide-react";
import { toImageSrc } from "@/lib/utils";
import { Skeleton } from "../ui/skeleton";
import { Link } from "react-router";

type CategoryCardProps = {
  category: Category;
  onDelete: (id: string) => void;
};

const CategoryCard = ({ category, onDelete }: CategoryCardProps) => {
  return (
    <div className="flex flex-col gap-4 justify-between items-center bg-card p-4">
      <img
        src={toImageSrc(category.image)}
        alt={category.name}
        className="h-56 w-56 object-cover"
      />
      <h3 className="font-semibold">{category.name}</h3>
      <div className="flex flex-1 gap-2 justify-between items-center">
        <Link
          to={`/admin/categories/${category.id}/edit`}
          className={buttonVariants()}
        >
          <SquarePen />
        </Link>
        <Button
          className="cursor-pointer"
          onClick={() => onDelete(category.id)}
        >
          <Trash />
        </Button>
      </div>
    </div>
  );
};

export const CategoryCardSkeleton = () => {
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

export default CategoryCard;
