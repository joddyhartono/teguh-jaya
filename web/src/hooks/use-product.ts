import {
  createProduct,
  getProduct,
  updateProduct,
} from "@/services/product-service";
import { type Product, type ProductFormState } from "@/types/product";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const useProduct = (id?: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(!!id);

  useEffect(() => {
    if (!id) {
      setProduct(null);
      setIsLoading(false);
      return;
    }
    fetchProduct(id);
  }, [id]);

  const handleCreate = async (payload: ProductFormState) => {
    try {
      setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProduct = async (id: string) => {
    try {
      setIsLoading(true);
      const selected = await getProduct(id);
      console.log(selected);
      if (selected) {
        setProduct(selected);
      }
      return selected;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.error ?? error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      }
      setProduct(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async (payload: ProductFormState, id: string) => {
    try {
      setIsLoading(true);
      const updated = await updateProduct(payload, id);
      if (updated) {
        toast.success("Produk berhasil diubah!");
      }
      return updated;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.error ?? error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    product,
    isLoading,
    handleCreate,
    fetchProduct,
    handleUpdate,
  };
};

export default useProduct;
