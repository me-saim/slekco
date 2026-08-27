import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { uniqueSlug } from "@/lib/admin/helpers";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { catalogueImage } from "@/lib/images";
import { productWriteSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const { id } = await ctx.params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true, brand: true },
  });
  if (!product) return fail("Product not found", 404);
  return ok(product);
}

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  try {
    const { id } = await ctx.params;
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) return fail("Product not found", 404);

    const parsed = productWriteSchema.safeParse(await request.json());
    if (!parsed.success) {
      return fail("Validation failed", 400, parsed.error.flatten());
    }

    const data = parsed.data;
    const slug = await uniqueSlug(data.slug || data.name, async (value) => {
      const found = await prisma.product.findUnique({ where: { slug: value } });
      return Boolean(found) && found!.id !== id;
    });

    const product = await prisma.product.update({
      where: { id },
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
      action: "UPDATE",
      entity: "Product",
      entityId: id,
    });

    return ok(product);
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const { id } = await ctx.params;
  const linked = await prisma.orderItem.count({ where: { productId: id } });
  if (linked > 0) {
    return fail("Cannot delete a product that appears on orders", 409);
  }

  try {
    await prisma.product.delete({ where: { id } });
    await writeAudit({
      actor: auth.session,
      action: "DELETE",
      entity: "Product",
      entityId: id,
    });
    return ok({ id });
  } catch {
    return fail("Product not found", 404);
  }
}
