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

type ProductFormProps = {
  submitLabel: string;
  onSubmit: (data: ProductFormState) => Promise<Product | null>;
  categories: Category[];
};

const ProductForm = ({
  submitLabel,
  onSubmit,
  categories,
}: ProductFormProps) => {
  const [form, setForm] = useState<ProductFormState>({
    categoryId: "",
    name: "",
    description: "",
    image: "",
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

    const created = await onSubmit(form);
    if (created) {
      navigate("/admin/dashboard");
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <FormField
        label="Nama Produk"
        name="name"
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        label="Deskripsi Produk"
        name="description"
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
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
};

export default ProductForm;
