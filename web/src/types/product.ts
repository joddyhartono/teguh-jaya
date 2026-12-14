export type Product = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  image: string;
};

export type ProductFormState = Omit<Product, "id">;
