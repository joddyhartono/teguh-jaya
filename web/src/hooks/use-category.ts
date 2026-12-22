import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { createCategory, updateCategory } from "@/store/slices/category-slice";
import { type CategoryFormState } from "@/types/category";
import { useState } from "react";
import { toast } from "sonner";

const useCategory = (id?: string) => {
  const dispatch = useAppDispatch();
  const category = useAppSelector(
    (state) => state.category.categories.find((c) => c.id === id) ?? null,
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async (payload: CategoryFormState) => {
    try {
      setIsLoading(true);
      const created = await dispatch(createCategory(payload)).unwrap();
      if (created) {
        toast.success("Kategori berhasil dibuat!");
      }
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

  const handleUpdate = async (payload: CategoryFormState, id: string) => {
    try {
      setIsLoading(true);
      const updated = await dispatch(updateCategory({ payload, id })).unwrap();
      if (updated) {
        toast.success("Kategori berhasil diubah!");
      }
      return updated;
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
    category,
    isLoading,
    handleCreate,
    handleUpdate,
  };
};

export default useCategory;
