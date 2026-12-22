import instance from "@/lib/axios-instance";
import { CATEGORIES } from "@/lib/endpoints";
import type { CategoryFormState } from "@/types/category";

const getCategories = async () => {
  const response = await instance.get(CATEGORIES.BASE);
  return response.data;
};

const createCategory = async (payload: CategoryFormState) => {
  const response = await instance.post(CATEGORIES.BASE, payload);
  return response.data;
};

const updateCategory = async (payload: CategoryFormState, id: string) => {
  const response = await instance.put(CATEGORIES.DETAIL(id), payload);
  return response.data;
};

const deleteCategory = async (id: string) => {
  const response = await instance.delete(CATEGORIES.DETAIL(id));
  return response.data;
};

export { getCategories, createCategory, updateCategory, deleteCategory };
