import { fail, ok } from "@/lib/api";
import { getBrands } from "@/lib/queries";

export async function GET() {
  try {
    const brands = await getBrands();
    return ok(
      brands.map((brand) => ({
        id: brand.id,
        name: brand.name,
        slug: brand.slug,
        tagline: brand.tagline,
        productCount: brand._count.products,
      })),
    );
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
