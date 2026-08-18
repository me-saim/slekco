import { ok } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const since = new Date();
  since.setDate(since.getDate() - 30);

  const [
    productCount,
    orderCount,
    customerCount,
    leadCount,
    newLeads,
    lowStock,
    revenue,
    recentOrders,
    recentLeads,
    orderByStatus,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.customer.count(),
    prisma.contact.count(),
    prisma.contact.count({ where: { status: "NEW" } }),
    prisma.product.count({ where: { stock: { lte: 5 } } }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: "CANCELLED" }, createdAt: { gte: since } },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: { id: true, name: true, email: true, total: true, status: true, createdAt: true },
    }),
    prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: { id: true, name: true, email: true, subject: true, status: true, createdAt: true },
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  return ok({
    productCount,
    orderCount,
    customerCount,
    leadCount,
    newLeads,
    lowStock,
    revenue30d: revenue._sum.total ?? 0,
    recentOrders,
    recentLeads,
    orderByStatus: Object.fromEntries(
      orderByStatus.map((row) => [row.status, row._count.status]),
    ),
  });
}
