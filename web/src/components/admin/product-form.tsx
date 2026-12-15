import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import type { ProductFormState } from "@/types/product";
import type { Product } from "@/types/product";
import type { Category } from "@/types/category";
import { useNavigate } from "react-router";
import FormField from "../shared/form-field";
import { Skeleton } from "../ui/skeleton";

type ProductFormProps = {
  submitLabel: string;
  onSubmit: (data: ProductFormState) => Promise<Product | null>;
  isLoading: boolean;
  categories: Category[];
  product?: Product;
};

const ProductForm = ({
  submitLabel,
  onSubmit,
  isLoading,
  categories,
  product,
}: ProductFormProps) => {
  const [form, setForm] = useState<ProductFormState>({
    categoryId: product?.categoryId || "",
    name: product?.name || "",
    description: product?.description || "",
    image: product?.image || "",
  });

  const [errors, setErrors] = useState<ProductFormState>({
    categoryId: "",
    name: "",
    description: "",
    image: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (e.target instanceof HTMLInputElement && e.target.type === "file") {
      const file = e.target.files?.[0];
      if (!file) {
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result !== "string") {
          return;
        }

        const base64 = reader.result.split(",")[1];
        setForm((prev) => ({ ...prev, [e.target.name]: base64 }));
      };
    } else {
      setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      form.name === product?.name &&
      form.description === product?.description &&
      form.categoryId === product?.categoryId &&
      form.image === product?.image
    ) {
      navigate("/admin/dashboard");
    }

    if (form.name === "") {
      setErrors((prev) => ({
        ...prev,
        name: "Nama produk wajib diisi",
      }));
    }

    if (form.description === "") {
      setErrors((prev) => ({
        ...prev,
        description: "Deskripsi produk wajib diisi",
      }));
    }

    if (form.categoryId === "") {
      setErrors((prev) => ({
        ...prev,
        categoryId: "Kategori produk wajib diisi",
      }));
    }

    if (form.image === "") {
      setErrors((prev) => ({
        ...prev,
        image: "Gambar produk wajib diisi",
      }));
    }

    if (
      form.categoryId === "" ||
      form.name === "" ||
      form.description === "" ||
      form.image === ""
    ) {
      return;
    }

    const submitted = await onSubmit(form);
    if (submitted) {
      navigate("/admin/dashboard");
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <FormField
        label="Nama Produk"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        label="Deskripsi Produk"
        name="description"
        value={form.description}
        onChange={handleChange}
        error={errors.description}
      />
      <div className="w-full flex flex-col gap-2 justify-between">
        <Label
          htmlFor="categoryId"
          className={errors.categoryId ? "text-red-500" : ""}
        >
          Kategori
        </Label>
        <RadioGroup
          value={form.categoryId}
          onValueChange={(value) =>
            setForm((prev) => ({ ...prev, categoryId: value }))
          }
          aria-labelledby="categoryId"
          name="categoryId"
          className="w-fit"
        >
          {categories.map((category) => (
            <div key={category.id} className="flex items-center gap-3">
              <RadioGroupItem
                value={category.id}
                id={category.id}
                className={errors.categoryId ? "text-red-500" : ""}
              />
              <Label
                htmlFor={category.id}
                className={errors.categoryId ? "text-red-500" : ""}
              >
                {category.name}
              </Label>
            </div>
          ))}
        </RadioGroup>
        {errors.categoryId && (
          <p className="text-red-500">{errors.categoryId}</p>
        )}
      </div>
      <div className="w-full flex flex-col gap-2 justify-between">
        <Label htmlFor="image" className={errors.image ? "text-red-500" : ""}>
          Gambar Produk
        </Label>
        <Input
          type="file"
          id="image"
          name="image"
          onChange={handleChange}
          className={errors.image ? "border-red-500 text-red-500" : ""}
        ></Input>
        {errors.image && <p className="text-red-500">{errors.image}</p>}
      </div>
      <Button type="submit" disabled={isLoading}>
        {submitLabel}
      </Button>
    </form>
  );
};

export const ProductFormSkeleton = () => (
  <div className="flex flex-col gap-4">
    {Array.from({ length: 2 }).map((_, i) => (
      <div key={i} className="flex flex-col gap-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-full" />
      </div>
    ))}
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-16" />
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-4 rounded-full" />
          <Skeleton className="h-4 w-24" />
        </div>
      ))}
    </div>
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-9 w-full" />
    </div>
    <Skeleton className="h-9 w-full" />
  </div>
);

export default ProductForm;
