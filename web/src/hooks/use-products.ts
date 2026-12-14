import {
  createProduct,
  deleteProduct,
  getProducts,
} from "@/services/product-service";
import type { Product, ProductFormState } from "@/types/product";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const data = await getProducts();
      if (data) {
        setProducts(data);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error ?? error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async (payload: ProductFormState) => {
    try {
      const created = await createProduct(payload);
      if (created) {
        toast.success("Produk berhasil dibuat!");
      }
      return created;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.error ?? error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      }
      return null;
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      await fetchProducts();
      toast.success("Produk berhasil dihapus!");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.error ?? error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    isLoading,
    handleCreate,
    handleDelete,
  };
};

export default useProducts;
