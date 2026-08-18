import { fail } from "@/lib/api";
import { PRODUCT_CSV_HEADERS, toCsv } from "@/lib/admin/csv";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  try {
    const products = await prisma.product.findMany({
      include: { category: true, brand: true },
      orderBy: { name: "asc" },
    });

    const csv = toCsv(
      [...PRODUCT_CSV_HEADERS],
      products.map((product) => [
        product.name,
        product.slug,
        product.description,
        product.price,
        product.originalPrice,
        product.stock,
        product.image,
        product.images.join("|"),
        product.category.slug,
        product.brand.slug,
        product.featured,
        product.features.join("|"),
      ]),
    );

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="slekco-products.csv"',
      },
    });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
