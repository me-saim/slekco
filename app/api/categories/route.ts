import { fail, ok } from "@/lib/api";
import { getCategories } from "@/lib/queries";

export async function GET() {
  try {
    const categories = await getCategories();
    return ok(
      categories.map((category) => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        image: category.image,
        productCount: category._count.products,
      })),
    );
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
