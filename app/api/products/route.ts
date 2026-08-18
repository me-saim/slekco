import { fail, ok } from "@/lib/api";
import { getProducts } from "@/lib/queries";
import { productQuerySchema } from "@/lib/validations";
import { serializeProduct } from "@/lib/serialize";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = productQuerySchema.safeParse({
      category: searchParams.get("category") ?? undefined,
      brand: searchParams.get("brand") ?? undefined,
      search: searchParams.get("search") ?? undefined,
      sort: searchParams.get("sort") ?? undefined,
      minPrice: searchParams.get("minPrice") ?? undefined,
      maxPrice: searchParams.get("maxPrice") ?? undefined,
    });

    if (!parsed.success) {
      return fail("Invalid query parameters", 400, parsed.error.flatten());
    }

    const { products, total } = await getProducts(parsed.data);

    return ok({
      products: products.map(serializeProduct),
      total,
    });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
