import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { idsSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const parsed = idsSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Select at least one lead", 400);

  const result = await prisma.contact.deleteMany({
    where: { id: { in: parsed.data.ids } },
  });
  await writeAudit({
    actor: auth.session,
    action: "BULK_DELETE",
    entity: "Contact",
    metadata: { deleted: result.count },
  });
  return ok({ deleted: result.count, skipped: [] as string[] });
}
