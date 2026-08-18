import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { customerWriteSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      orders: { orderBy: { createdAt: "desc" }, take: 50 },
    },
  });
  if (!customer) return fail("Customer not found", 404);
  const leads = await prisma.contact.findMany({
    where: { email: customer.email },
    orderBy: { createdAt: "desc" },
  });
  return ok({ ...customer, leads });
}

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const parsed = customerWriteSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  try {
    const customer = await prisma.customer.update({
      where: { id },
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        city: parsed.data.city || null,
        notes: parsed.data.notes ?? "",
        tags: parsed.data.tags ?? [],
      },
    });
    await writeAudit({ actor: auth.session, action: "UPDATE", entity: "Customer", entityId: id });
    return ok(customer);
  } catch {
    return fail("Customer not found or email already in use", 409);
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const orders = await prisma.order.count({ where: { customerId: id } });
  if (orders > 0) {
    return fail("Cannot delete a customer with orders. Clear the notes instead.", 409);
  }
  try {
    await prisma.customer.delete({ where: { id } });
    await writeAudit({ actor: auth.session, action: "DELETE", entity: "Customer", entityId: id });
    return ok({ id });
  } catch {
    return fail("Customer not found", 404);
  }
}
