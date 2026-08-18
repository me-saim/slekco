import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { idsSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const parsed = idsSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Select at least one brand", 400);

  const blockedRows = await prisma.product.findMany({
    where: { brandId: { in: parsed.data.ids } },
    select: { brandId: true },
  });
  const blocked = new Set(blockedRows.map((row) => row.brandId));
  const deletable = parsed.data.ids.filter((id) => !blocked.has(id));
  if (deletable.length) {
    await prisma.brand.deleteMany({ where: { id: { in: deletable } } });
  }
  await writeAudit({
    actor: auth.session,
    action: "BULK_DELETE",
    entity: "Brand",
    metadata: { deleted: deletable.length, skipped: blocked.size },
  });
  return ok({ deleted: deletable.length, skipped: [...blocked] });
}
