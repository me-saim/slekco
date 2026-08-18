import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { idsSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  try {
    const parsed = idsSchema.safeParse(await request.json());
    if (!parsed.success) return fail("Select at least one product", 400);

    const linked = await prisma.orderItem.findMany({
      where: { productId: { in: parsed.data.ids } },
      select: { productId: true },
    });
    const blocked = new Set(linked.map((row) => row.productId));
    const deletable = parsed.data.ids.filter((id) => !blocked.has(id));

    if (deletable.length) {
      await prisma.product.deleteMany({ where: { id: { in: deletable } } });
    }

    await writeAudit({
      actor: auth.session,
      action: "BULK_DELETE",
      entity: "Product",
      metadata: {
        requested: parsed.data.ids.length,
        deleted: deletable.length,
        skipped: blocked.size,
      },
    });

    return ok({
      deleted: deletable.length,
      skipped: [...blocked],
    });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
