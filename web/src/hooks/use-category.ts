import { useAppDispatch } from "@/store/hooks";
import { createCategory } from "@/store/slices/category-slice";
import type { CategoryFormState } from "@/types/category";
import { useState } from "react";
import { toast } from "sonner";

const useCategory = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async (payload: CategoryFormState) => {
    try {
      setIsLoading(true);
      const created = await dispatch(createCategory(payload)).unwrap();
      toast.success("Kategori berhasil dibuat!");
      return created;
    } catch (error) {
      if (typeof error === "object" && error !== null && "message" in error) {
        toast.error(String(error.message));
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    handleCreate,
  };
};

export default useCategory;
