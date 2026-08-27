import type { ProductWithRelations } from "@/lib/queries";
import { catalogueImage } from "@/lib/images";
import { discountPercent } from "@/lib/utils";

export function serializeProduct(product: ProductWithRelations) {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    features: product.features,
    specifications: product.specifications,
    price: product.price,
    originalPrice: product.originalPrice,
    discountPercent: discountPercent(product.price, product.originalPrice),
    stock: product.stock,
    image: catalogueImage(product.image),
    images: product.images.map(catalogueImage),
    rating: product.rating,
    reviewCount: product.reviewCount,
    featured: product.featured,
    category: {
      id: product.category.id,
      name: product.category.name,
      slug: product.category.slug,
    },
    brand: {
      id: product.brand.id,
      name: product.brand.name,
      slug: product.brand.slug,
    },
    createdAt: product.createdAt.toISOString(),
  };
}
