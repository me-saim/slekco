import { fail, ok } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return fail("Validation failed", 400, parsed.error.flatten());
    }

    const contact = await prisma.contact.create({
      data: parsed.data,
    });

    return ok({ id: contact.id }, 201);
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
