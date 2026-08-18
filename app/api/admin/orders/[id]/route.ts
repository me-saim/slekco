import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { orderUpdateSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { product: true } },
      customer: true,
    },
  });
  if (!order) return fail("Order not found", 404);
  return ok(order);
}

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const parsed = orderUpdateSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  try {
    const order = await prisma.order.update({
      where: { id },
      data: parsed.data,
      include: { items: { include: { product: true } }, customer: true },
    });
    await writeAudit({
      actor: auth.session,
      action: "UPDATE",
      entity: "Order",
      entityId: id,
      metadata: parsed.data,
    });
    return ok(order);
  } catch {
    return fail("Order not found", 404);
  }
}
