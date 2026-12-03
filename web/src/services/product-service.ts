import instance from "@/lib/axios-instance";
import { PRODUCTS } from "@/lib/endpoints";

const getProducts = async () => {
  const response = await instance.get(PRODUCTS.BASE);
  return response.data;
};

const getProductsByCategoryId = async (categoryId: string) => {
  const response = await instance.get(PRODUCTS.BY_CATEGORY(categoryId));
  return response.data;
};

const deleteProduct = async (id: string) => {
  const response = await instance.delete(PRODUCTS.DETAIL(id));
  return response.data;
};

export { getProducts, getProductsByCategoryId, deleteProduct };
