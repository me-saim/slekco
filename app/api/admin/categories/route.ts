import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { uniqueSlug } from "@/lib/admin/helpers";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { categoryWriteSchema } from "@/lib/validations";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const items = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
  return ok({ items, total: items.length, page: 1, pageSize: items.length || 20 });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const parsed = categoryWriteSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  const slug = await uniqueSlug(parsed.data.slug || parsed.data.name, async (value) =>
    Boolean(await prisma.category.findUnique({ where: { slug: value } })),
  );

  const category = await prisma.category.create({
    data: { name: parsed.data.name, slug, image: parsed.data.image },
  });
  await writeAudit({
    actor: auth.session,
    action: "CREATE",
    entity: "Category",
    entityId: category.id,
  });
  return ok(category, 201);
}
