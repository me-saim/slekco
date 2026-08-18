import { fail, ok } from "@/lib/api";
import { getProductBySlug } from "@/lib/queries";
import { serializeProduct } from "@/lib/serialize";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
      return fail("Product not found", 404);
    }

    return ok(serializeProduct(product));
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
