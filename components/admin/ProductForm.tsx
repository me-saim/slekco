"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { toast } from "sonner";

type Facet = { id: string; name: string };
type ProductInput = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  features: string[];
  specifications?: Record<string, string> | null;
  price: number;
  originalPrice: number;
  stock: number;
  image: string;
  images: string[];
  featured: boolean;
  categoryId: string;
  brandId: string;
};

export function ProductForm({
  categories,
  brands,
  product,
}: {
  categories: Facet[];
  brands: Facet[];
  product?: ProductInput;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const specsText = useMemo(() => {
    if (!product?.specifications) return "";
    return Object.entries(product.specifications)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
  }, [product]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const features = String(form.get("features") ?? "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const images = String(form.get("images") ?? "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const specifications: Record<string, string> = {};
    String(form.get("specifications") ?? "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .forEach((line) => {
        const [key, ...rest] = line.split(":");
        if (key && rest.length) specifications[key.trim()] = rest.join(":").trim();
      });

    const payload = {
      name: form.get("name"),
      slug: form.get("slug"),
      description: form.get("description"),
      features,
      specifications,
      price: Number(form.get("price")),
      originalPrice: Number(form.get("originalPrice")),
      stock: Number(form.get("stock")),
      image: form.get("image"),
      images,
      featured: form.get("featured") === "on",
      categoryId: form.get("categoryId"),
      brandId: form.get("brandId"),
    };

    setPending(true);
    try {
      if (product?.id) {
        await adminFetch(`/api/admin/products/${product.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        toast.success("Product updated");
      } else {
        await adminFetch("/api/admin/products", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success("Product created");
      }
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    } finally {
      setPending(false);
    }
  }

  const field = "rounded-xl";

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-4 rounded-3xl border border-border bg-surface p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Name</span>
          <Input name="name" required defaultValue={product?.name} className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Slug (optional)</span>
          <Input name="slug" defaultValue={product?.slug} className={field} />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Description</span>
        <textarea
          name="description"
          required
          rows={5}
          defaultValue={product?.description}
          className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Price (₹)</span>
          <Input name="price" type="number" min={1} required defaultValue={product?.price} className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Original price</span>
          <Input
            name="originalPrice"
            type="number"
            min={1}
            required
            defaultValue={product?.originalPrice}
            className={field}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Stock</span>
          <Input name="stock" type="number" min={0} required defaultValue={product?.stock ?? 0} className={field} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Category</span>
          <select
            name="categoryId"
            required
            defaultValue={product?.categoryId}
            className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm"
          >
            <option value="">Select</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Brand</span>
          <select
            name="brandId"
            required
            defaultValue={product?.brandId}
            className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm"
          >
            <option value="">Select</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Main image URL</span>
        <Input name="image" type="url" required defaultValue={product?.image} className={field} />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Gallery URLs (one per line)</span>
        <textarea
          name="images"
          rows={3}
          defaultValue={product?.images.join("\n")}
          className="w-full rounded-2xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Features (one per line)</span>
        <textarea
          name="features"
          rows={4}
          defaultValue={product?.features.join("\n")}
          className="w-full rounded-2xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">Specifications (`Key: value`, one per line)</span>
        <textarea
          name="specifications"
          rows={4}
          defaultValue={specsText}
          className="w-full rounded-2xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} />
        Featured on homepage
      </label>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : product ? "Save changes" : "Create product"}
      </Button>
    </form>
  );
}
