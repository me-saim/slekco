import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { uniqueSlug } from "@/lib/admin/helpers";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { brandWriteSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const parsed = brandWriteSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  const slug = await uniqueSlug(parsed.data.slug || parsed.data.name, async (value) => {
    const found = await prisma.brand.findUnique({ where: { slug: value } });
    return Boolean(found) && found!.id !== id;
  });

  try {
    const brand = await prisma.brand.update({
      where: { id },
      data: {
        name: parsed.data.name,
        slug,
        tagline: parsed.data.tagline || null,
      },
    });
    await writeAudit({ actor: auth.session, action: "UPDATE", entity: "Brand", entityId: id });
    return ok(brand);
  } catch {
    return fail("Brand not found", 404);
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const count = await prisma.product.count({ where: { brandId: id } });
  if (count > 0) return fail("Reassign or delete products for this brand first", 409);
  try {
    await prisma.brand.delete({ where: { id } });
    await writeAudit({ actor: auth.session, action: "DELETE", entity: "Brand", entityId: id });
    return ok({ id });
  } catch {
    return fail("Brand not found", 404);
  }
}
