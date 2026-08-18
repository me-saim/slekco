import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return fail("Validation failed", 400, parsed.error.flatten());
    }

    const productIds = parsed.data.items.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== productIds.length) {
      return fail("One or more products are no longer available", 400);
    }

    const productMap = new Map(products.map((product) => [product.id, product]));
    let total = 0;
    const orderItems = parsed.data.items.map((item) => {
      const product = productMap.get(item.productId)!;
      if (item.quantity > product.stock) {
        throw new Error(`Not enough stock for ${product.name}`);
      }
      total += product.price * item.quantity;
      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const customer = await prisma.customer.upsert({
      where: { email: parsed.data.email.toLowerCase() },
      create: {
        email: parsed.data.email.toLowerCase(),
        name: parsed.data.name,
        city: parsed.data.city,
      },
      update: {
        name: parsed.data.name,
        city: parsed.data.city,
      },
    });

    const order = await prisma.$transaction(async (tx) => {
      for (const item of orderItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return tx.order.create({
        data: {
          name: parsed.data.name,
          email: parsed.data.email.toLowerCase(),
          address: parsed.data.address,
          city: parsed.data.city,
          pincode: parsed.data.pincode,
          total,
          customerId: customer.id,
          items: { create: orderItems },
        },
      });
    });

    return ok({ id: order.id, total: order.total }, 201);
  } catch (error) {
    const message =
      error instanceof Error && error.message.startsWith("Not enough stock")
        ? error.message
        : "Something went wrong.";
    console.error(error);
    return fail(message, message.startsWith("Not enough") ? 400 : 500);
  }
}
