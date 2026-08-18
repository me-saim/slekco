import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { customerWriteSchema } from "@/lib/validations";
import { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim() ?? "";
  const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const pageSize = Math.min(100, Math.max(5, Number(searchParams.get("pageSize") ?? 20) || 20));

  const where: Prisma.CustomerWhereInput = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { city: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  const [items, total] = await Promise.all([
    prisma.customer.findMany({
      where,
      include: { _count: { select: { orders: true } } },
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.customer.count({ where }),
  ]);

  return ok({ items, total, page, pageSize });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  const parsed = customerWriteSchema.safeParse(await request.json());
  if (!parsed.success) return fail("Validation failed", 400, parsed.error.flatten());

  try {
    const customer = await prisma.customer.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        city: parsed.data.city || null,
        notes: parsed.data.notes ?? "",
        tags: parsed.data.tags ?? [],
      },
    });
    await writeAudit({
      actor: auth.session,
      action: "CREATE",
      entity: "Customer",
      entityId: customer.id,
    });
    return ok(customer, 201);
  } catch {
    return fail("A customer with this email already exists", 409);
  }
}
