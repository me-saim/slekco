import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { leadUpdateSchema } from "@/lib/validations";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const lead = await prisma.contact.findUnique({ where: { id } });
  if (!lead) return fail("Lead not found", 404);
  return ok(lead);
}

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  const parsed = leadUpdateSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  try {
    const lead = await prisma.contact.update({
      where: { id },
      data: {
        ...parsed.data,
        email: parsed.data.email?.toLowerCase(),
      },
    });
    await writeAudit({ actor: auth.session, action: "UPDATE", entity: "Contact", entityId: id });
    return ok(lead);
  } catch {
    return fail("Lead not found", 404);
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const { id } = await ctx.params;
  try {
    await prisma.contact.delete({ where: { id } });
    await writeAudit({ actor: auth.session, action: "DELETE", entity: "Contact", entityId: id });
    return ok({ id });
  } catch {
    return fail("Lead not found", 404);
  }
}
