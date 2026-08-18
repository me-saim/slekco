import { PRODUCT_CSV_HEADERS, toCsv } from "@/lib/admin/csv";
import { requireAdminApi } from "@/lib/auth/guard";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const csv = toCsv(
    [...PRODUCT_CSV_HEADERS],
    [
      [
        "Pulse Wireless Headphones",
        "pulse-wireless-headphones",
        "Over-ear headphones tuned for long listening days.",
        2999,
        3999,
        40,
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
        "",
        "electronics",
        "aether",
        false,
        "ANC|40-hour battery",
      ],
    ],
  );

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="slekco-products-template.csv"',
    },
  });
}
