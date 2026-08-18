import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { idsSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const parsed = idsSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Select at least one customer", 400);

  const blockedRows = await prisma.order.findMany({
    where: { customerId: { in: parsed.data.ids } },
    select: { customerId: true },
  });
  const blocked = new Set(
    blockedRows.map((row) => row.customerId).filter((id): id is string => Boolean(id)),
  );
  const deletable = parsed.data.ids.filter((id) => !blocked.has(id));
  if (deletable.length) {
    await prisma.customer.deleteMany({ where: { id: { in: deletable } } });
  }
  await writeAudit({
    actor: auth.session,
    action: "BULK_DELETE",
    entity: "Customer",
    metadata: { deleted: deletable.length, skipped: blocked.size },
  });
  return ok({ deleted: deletable.length, skipped: [...blocked] });
}
