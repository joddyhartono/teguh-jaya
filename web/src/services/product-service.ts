import instance from "@/lib/axios-instance";
import { PRODUCTS } from "@/lib/endpoints";
import type { ProductFormState } from "@/types/product";

const getProducts = async () => {
  const response = await instance.get(PRODUCTS.BASE);
  return response.data;
};

const getProduct = async (id: string) => {
  const response = await instance.get(PRODUCTS.DETAIL(id));
  return response.data;
};

const getProductsByCategoryId = async (categoryId: string) => {
  const response = await instance.get(PRODUCTS.BY_CATEGORY(categoryId));
  return response.data;
};

const createProduct = async (payload: ProductFormState) => {
  const response = await instance.post(PRODUCTS.BASE, payload);
  return response.data;
};

const updateProduct = async (payload: ProductFormState, id: string) => {
  const response = await instance.put(PRODUCTS.DETAIL(id), payload);
  return response.data;
};

const deleteProduct = async (id: string) => {
  const response = await instance.delete(PRODUCTS.DETAIL(id));
  return response.data;
};

export {
  getProducts,
  getProduct,
  getProductsByCategoryId,
  createProduct,
  updateProduct,
  deleteProduct,
};
