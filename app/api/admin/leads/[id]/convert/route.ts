import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const lead = await prisma.contact.findUnique({ where: { id } });
  if (!lead) return fail("Lead not found", 404);

  const customer = await prisma.customer.upsert({
    where: { email: lead.email.toLowerCase() },
    create: {
      email: lead.email.toLowerCase(),
      name: lead.name,
      notes: lead.notes,
      tags: ["from-lead"],
    },
    update: {
      name: lead.name,
    },
  });

  await prisma.contact.update({
    where: { id },
    data: { status: "WON" },
  });

  await writeAudit({
    actor: auth.session,
    action: "CONVERT",
    entity: "Contact",
    entityId: id,
    metadata: { customerId: customer.id },
  });

  return ok(customer);
}
