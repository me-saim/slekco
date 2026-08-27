import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { uniqueSlug } from "@/lib/admin/helpers";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { catalogueImage } from "@/lib/images";
import { productWriteSchema } from "@/lib/validations";
import { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() ?? "";
    const categoryId = searchParams.get("categoryId") ?? "";
    const brandId = searchParams.get("brandId") ?? "";
    const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
    const pageSize = Math.min(100, Math.max(5, Number(searchParams.get("pageSize") ?? 20) || 20));

    const where: Prisma.ProductWhereInput = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (brandId) where.brandId = brandId;

    const [rows, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: true, brand: true },
        orderBy: { updatedAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.product.count({ where }),
    ]);

    const items = rows.map((product) => ({
      ...product,
      image: catalogueImage(product.image),
      images: product.images.map(catalogueImage),
    }));

    return ok({ items, total, page, pageSize });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  try {
    const parsed = productWriteSchema.safeParse(await request.json());
    if (!parsed.success) {
      return fail("Validation failed", 400, parsed.error.flatten());
    }

    const data = parsed.data;
    const slug = await uniqueSlug(data.slug || data.name, async (value) => {
      const found = await prisma.product.findUnique({ where: { slug: value } });
      return Boolean(found);
    });

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        features: data.features,
        specifications: data.specifications,
        price: data.price,
        originalPrice: Math.max(data.originalPrice, data.price),
        stock: data.stock,
        image: catalogueImage(data.image),
        images: (data.images.length ? data.images : [data.image]).map(catalogueImage),
        featured: data.featured,
        categoryId: data.categoryId,
        brandId: data.brandId,
        rating: data.rating,
        reviewCount: data.reviewCount,
      },
      include: { category: true, brand: true },
    });

    await writeAudit({
      actor: auth.session,
      action: "CREATE",
      entity: "Product",
      entityId: product.id,
      metadata: { name: product.name },
    });

    return ok(product, 201);
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
