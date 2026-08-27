import { fail, ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { parseCsv, PRODUCT_CSV_HEADERS } from "@/lib/admin/csv";
import { uniqueSlug } from "@/lib/admin/helpers";
import { requireAdminApi } from "@/lib/auth/guard";
import { prisma } from "@/lib/prisma";
import { catalogueImage } from "@/lib/images";

const MAX_BYTES = 1024 * 1024;
const MAX_ROWS = 200;

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return fail("Upload a CSV file", 400);
    if (file.size > MAX_BYTES) return fail("CSV must be under 1MB", 400);

    const text = await file.text();
    const { headers, rows } = parseCsv(text);
    const missing = PRODUCT_CSV_HEADERS.filter((h) => !headers.includes(h));
    if (missing.length) {
      return fail(`Missing columns: ${missing.join(", ")}`, 400);
    }
    if (rows.length > MAX_ROWS) {
      return fail(`Upload at most ${MAX_ROWS} rows at a time`, 400);
    }

    const [categories, brands] = await Promise.all([
      prisma.category.findMany(),
      prisma.brand.findMany(),
    ]);
    const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
    const brandBySlug = new Map(brands.map((b) => [b.slug, b]));

    const errors: { row: number; message: string }[] = [];
    let created = 0;

    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      const line = i + 2;
      try {
        const category = categoryBySlug.get(row.categorySlug);
        const brand = brandBySlug.get(row.brandSlug);
        if (!category) throw new Error(`Unknown categorySlug "${row.categorySlug}"`);
        if (!brand) throw new Error(`Unknown brandSlug "${row.brandSlug}"`);

        const price = Number(row.price);
        const originalPrice = Number(row.originalPrice || row.price);
        const stock = Number(row.stock || 0);
        if (!row.name || !Number.isFinite(price) || price <= 0) {
          throw new Error("name and a positive price are required");
        }
        if (!row.description || row.description.length < 10) {
          throw new Error("description must be at least 10 characters");
        }
        if (!row.image) throw new Error("image URL is required");

        const slug = await uniqueSlug(row.slug || row.name, async (value) => {
          const found = await prisma.product.findUnique({ where: { slug: value } });
          return Boolean(found);
        });

        const extraImages = row.images
          ? row.images.split("|").map((s) => s.trim()).filter(Boolean)
          : [];

        await prisma.product.create({
          data: {
            name: row.name,
            slug,
            description: row.description,
            price: Math.round(price),
            originalPrice: Math.round(Math.max(originalPrice, price)),
            stock: Math.max(0, Math.round(stock)),
            image: catalogueImage(row.image),
            images: (extraImages.length ? extraImages : [row.image]).map(catalogueImage),
            categoryId: category.id,
            brandId: brand.id,
            featured: ["true", "1", "yes"].includes(row.featured.toLowerCase()),
            features: row.features
              ? row.features.split("|").map((s) => s.trim()).filter(Boolean)
              : [],
          },
        });
        created += 1;
      } catch (error) {
        errors.push({
          row: line,
          message: error instanceof Error ? error.message : "Invalid row",
        });
      }
    }

    await writeAudit({
      actor: auth.session,
      action: "BULK_UPLOAD",
      entity: "Product",
      metadata: { created, errors: errors.length },
    });

    return ok({ created, errors });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
