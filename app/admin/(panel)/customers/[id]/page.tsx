import { CustomerEditor } from "@/components/admin/CustomerEditor";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: { orders: { orderBy: { createdAt: "desc" }, take: 50 } },
  });
  if (!customer) notFound();
  const leads = await prisma.contact.findMany({
    where: { email: customer.email },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-3xl">
      <Link href="/admin/customers" className="text-sm text-muted hover:text-primary">
        ← Customers
      </Link>
      <CustomerEditor
        customer={JSON.parse(JSON.stringify({ ...customer, leads }))}
      />
    </div>
  );
}
