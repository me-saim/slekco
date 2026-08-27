"use client";

import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SafeImage } from "@/components/ui/safe-image";
import { adminFetch } from "@/lib/admin/client";
import { catalogueImage } from "@/lib/images";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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

function splitUrls(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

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
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imageUrl, setImageUrl] = useState(catalogueImage(product?.image) || product?.image || "");
  const [galleryText, setGalleryText] = useState((product?.images ?? []).join("\n"));
  const specsText = useMemo(() => {
    if (!product?.specifications) return "";
    return Object.entries(product.specifications)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
  }, [product]);
  const galleryUrls = splitUrls(galleryText);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const features = String(form.get("features") ?? "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const images = splitUrls(String(form.get("images") ?? "")).map(catalogueImage);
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
      image: catalogueImage(String(form.get("image") ?? "")),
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

  async function onDelete() {
    if (!product?.id) return;
    setPending(true);
    try {
      await adminFetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
      toast.success("Product deleted");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Delete failed");
      setConfirmDelete(false);
    } finally {
      setPending(false);
    }
  }

  const field = "rounded-xl";

  return (
    <>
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
        <div className="grid gap-4 sm:grid-cols-[160px_1fr] sm:items-start">
          <SafeImage
            src={imageUrl}
            alt="Main product preview"
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Main image URL</span>
            <Input
              name="image"
              type="url"
              required
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              placeholder="https://…"
              className={field}
            />
            <p className="mt-1.5 text-xs leading-5 text-muted">
              Paste a direct image link. Unsplash, Cloudinary, or your own CDN all work.
            </p>
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Gallery URLs (one per line)</span>
          <textarea
            name="images"
            rows={3}
            value={galleryText}
            onChange={(event) => setGalleryText(event.target.value)}
            placeholder="https://…/image-2.jpg"
            className="w-full rounded-2xl border border-border px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </label>
        {galleryUrls.length > 0 ? (
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {galleryUrls.map((url) => (
              <SafeImage
                key={url}
                src={url}
                alt=""
                className="aspect-square w-full rounded-xl object-cover"
              />
            ))}
          </div>
        ) : null}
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : product ? "Save changes" : "Create product"}
          </Button>
          {product?.id ? (
            <Button
              type="button"
              variant="ghost"
              disabled={pending}
              className="text-accent hover:text-accent"
              onClick={() => setConfirmDelete(true)}
            >
              Delete product
            </Button>
          ) : null}
        </div>
      </form>
      <ConfirmDialog
        open={confirmDelete}
        title="Delete this product?"
        body="This cannot be undone. If the product appears on an order, delete will be blocked."
        pending={pending}
        onClose={() => setConfirmDelete(false)}
        onConfirm={onDelete}
      />
    </>
  );
}
