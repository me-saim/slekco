import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { uniqueSlug } from "@/lib/admin/helpers";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { categoryWriteSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const parsed = categoryWriteSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  const slug = await uniqueSlug(parsed.data.slug || parsed.data.name, async (value) => {
    const found = await prisma.category.findUnique({ where: { slug: value } });
    return Boolean(found) && found!.id !== id;
  });

  try {
    const category = await prisma.category.update({
      where: { id },
      data: { name: parsed.data.name, slug, image: parsed.data.image },
    });
    await writeAudit({ actor: auth.session, action: "UPDATE", entity: "Category", entityId: id });
    return ok(category);
  } catch {
    return fail("Category not found", 404);
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) return fail("Reassign or delete products in this category first", 409);

  try {
    await prisma.category.delete({ where: { id } });
    await writeAudit({ actor: auth.session, action: "DELETE", entity: "Category", entityId: id });
    return ok({ id });
  } catch {
    return fail("Category not found", 404);
  }
}
