import { StatusPill } from "@/components/admin/StatusPill";
import { formatDate, formatPrice } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const since = new Date();
  since.setDate(since.getDate() - 30);

  const [
    productCount,
    orderCount,
    customerCount,
    newLeads,
    lowStock,
    revenue,
    recentOrders,
    recentLeads,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.customer.count(),
    prisma.contact.count({ where: { status: "NEW" } }),
    prisma.product.count({ where: { stock: { lte: 5 } } }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: "CANCELLED" }, createdAt: { gte: since } },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  const stats = [
    { label: "30-day revenue", value: formatPrice(revenue._sum.total ?? 0) },
    { label: "Orders", value: String(orderCount) },
    { label: "Customers", value: String(customerCount) },
    { label: "Products", value: String(productCount) },
    { label: "New leads", value: String(newLeads) },
    { label: "Low stock", value: String(lowStock) },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl">Overview</h1>
      <p className="mt-2 text-sm text-muted">
        Catalogue, orders, and CRM in one place.
      </p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-border bg-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-3xl">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-border bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm text-primary">
              View all
            </Link>
          </div>
          <ul className="space-y-3 text-sm">
            {recentOrders.length === 0 ? (
              <li className="text-muted">No orders yet.</li>
            ) : (
              recentOrders.map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-3">
                  <div>
                    <Link href={`/admin/orders/${order.id}`} className="font-medium">
                      {order.name}
                    </Link>
                    <p className="text-xs text-muted">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p>{formatPrice(order.total)}</p>
                    <StatusPill value={order.status} />
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>
        <section className="rounded-3xl border border-border bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl">Latest leads</h2>
            <Link href="/admin/leads" className="text-sm text-primary">
              View all
            </Link>
          </div>
          <ul className="space-y-3 text-sm">
            {recentLeads.length === 0 ? (
              <li className="text-muted">No leads yet.</li>
            ) : (
              recentLeads.map((lead) => (
                <li key={lead.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{lead.name}</p>
                    <p className="text-xs text-muted">{lead.subject}</p>
                  </div>
                  <StatusPill value={lead.status} />
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
