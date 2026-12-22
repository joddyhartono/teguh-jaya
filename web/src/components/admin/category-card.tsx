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
    <div className="flex flex-col gap-2 justify-between items-center border rounded-lg bg-card p-4 shadow-sm">
      <h3 className="font-semibold">{category.name}</h3>
      <img
        src={toImageSrc(category.image)}
        alt={category.name}
        className="h-56 w-auto"
      />
      <div className="flex flex-1 justify-between items-center ">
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
    <div className="flex flex-col gap-2 justify-between items-center border rounded-lg bg-card p-4 shadow-sm">
      <Skeleton className="h-6 w-24" />
      <Skeleton className="h-56 w-40" />
      <div className="flex flex-1 w-full justify-between items-center">
        <Skeleton className="h-9 w-10" />
        <Skeleton className="h-9 w-10" />
      </div>
    </div>
  );
};

export default CategoryCard;
