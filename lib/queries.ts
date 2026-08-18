import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { ProductFilters, ProductSort } from "@/types";

const productInclude = {
  category: true,
  brand: true,
} satisfies Prisma.ProductInclude;

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

function sortToOrderBy(sort?: ProductSort): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case "price_asc":
      return [{ price: "asc" }];
    case "price_desc":
      return [{ price: "desc" }];
    case "newest":
      return [{ createdAt: "desc" }];
    case "popular":
    default:
      return [{ featured: "desc" }, { reviewCount: "desc" }, { rating: "desc" }];
  }
}

export function buildProductWhere(
  filters: ProductFilters,
): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};

  if (filters.category) {
    where.category = { slug: filters.category };
  }

  if (filters.brand) {
    where.brand = { slug: filters.brand };
  }

  if (filters.search) {
    where.OR = [
      { name: { contains: filters.search, mode: "insensitive" } },
      { description: { contains: filters.search, mode: "insensitive" } },
      { brand: { name: { contains: filters.search, mode: "insensitive" } } },
    ];
  }

  if (filters.minPrice != null || filters.maxPrice != null) {
    where.price = {
      ...(filters.minPrice != null ? { gte: filters.minPrice } : {}),
      ...(filters.maxPrice != null ? { lte: filters.maxPrice } : {}),
    };
  }

  return where;
}

export async function getProducts(filters: ProductFilters = {}) {
  const where = buildProductWhere(filters);

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: productInclude,
      orderBy: sortToOrderBy(filters.sort),
    }),
    prisma.product.count({ where }),
  ]);

  return { products, total };
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: productInclude,
  });
}

export async function getRelatedProducts(product: ProductWithRelations, take = 4) {
  return prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
    },
    include: productInclude,
    orderBy: [{ featured: "desc" }, { reviewCount: "desc" }],
    take,
  });
}

export async function getFeaturedProducts(take = 8) {
  return prisma.product.findMany({
    where: { featured: true },
    include: productInclude,
    orderBy: { reviewCount: "desc" },
    take,
  });
}

export async function getCategories() {
  return prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
}

export async function getBrands() {
  return prisma.brand.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
}

export async function getPriceBounds(filters: Pick<ProductFilters, "category" | "brand" | "search"> = {}) {
  const where = buildProductWhere(filters);
  const aggregate = await prisma.product.aggregate({
    where,
    _min: { price: true },
    _max: { price: true },
  });

  return {
    min: aggregate._min.price ?? 0,
    max: aggregate._max.price ?? 0,
  };
}
