import { useState } from "react";
import FormField from "../shared/form-field";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import type { Category, CategoryFormState } from "@/types/category";
import { useNavigate } from "react-router";
import { Skeleton } from "../ui/skeleton";

type CategoryFormProps = {
  submitLabel: string;
  onSubmit: (data: CategoryFormState) => Promise<Category | null>;
  isLoading: boolean;
  category?: Category;
};

const CategoryForm = ({
  submitLabel,
  onSubmit,
  isLoading,
  category,
}: CategoryFormProps) => {
  const [form, setForm] = useState<CategoryFormState>({
    name: category?.name || "",
    description: category?.description || "",
    image: category?.image || "",
  });

  const [errors, setErrors] = useState<CategoryFormState>({
    name: "",
    description: "",
    image: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setForm((prev) => ({ ...prev, image: base64 }));
        setErrors((prev) => ({ ...prev, image: "" }));
      };
    } else {
      setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      form.name === category?.name &&
      form.description === category?.description &&
      form.image === category?.image
    ) {
      navigate("/admin/dashboard");
    }

    if (form.name === "") {
      setErrors((prev) => ({ ...prev, name: "Nama kategori wajib diisi" }));
    }

    if (form.description === "") {
      setErrors((prev) => ({
        ...prev,
        description: "Deskripsi produk wajib diisi",
      }));
    }

    if (form.image === "") {
      setErrors((prev) => ({
        ...prev,
        image: "Gambar produk wajib diisi",
      }));
    }

    if (form.name === "" || form.description === "" || form.image === "") {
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
        label="Nama Kategori"
        name="name"
        error={errors.name}
        value={form.name}
        onChange={handleChange}
      />
      <FormField
        label="Deskripsi Kategori"
        name="description"
        error={errors.description}
        value={form.description}
        onChange={handleChange}
      />
      <div className="w-full flex flex-col gap-2 justify-between">
        <Label htmlFor="image" className={errors.image ? "text-red-500" : ""}>
          Gambar Kategori
        </Label>
        <Input
          type="file"
          id="image"
          name="image"
          className={errors.image ? "border-red-500 text-red-500" : ""}
          onChange={handleChange}
        ></Input>
        {errors.image && <p className="text-red-500">{errors.image}</p>}
      </div>
      <Button type="submit" disabled={isLoading}>
        {submitLabel}
      </Button>
    </form>
  );
};

export const CategoryFormSkeleton = () => {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-9 w-full" />
        </div>
      ))}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-full" />
      </div>
      <Skeleton className="h-9 w-full" />
    </div>
  );
};

export default CategoryForm;
