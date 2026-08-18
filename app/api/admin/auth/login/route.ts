import { fail, ok } from "@/lib/api";
import { loginRateLimit, resetLoginRateLimit } from "@/lib/auth/rate-limit";
import { verifyPassword } from "@/lib/auth/password";
import { setSessionCookie } from "@/lib/auth/session";
import { writeAudit } from "@/lib/admin/audit";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations";

const DUMMY_HASH =
  "$2a$12$C6UzMDM.H6dfI/f/IKcEeOQ8nY7mQbQeQ0eQeQeQeQeQeQeQeQeQe";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";
    const limited = loginRateLimit(ip);
    if (!limited.ok) {
      return fail("Too many login attempts. Try again later.", 429);
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return fail("Invalid email or password", 400);
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });

    const valid = await verifyPassword(
      parsed.data.password,
      user?.passwordHash || DUMMY_HASH,
    );

    if (
      !user?.passwordHash ||
      !valid ||
      (user.role !== "ADMIN" && user.role !== "STAFF")
    ) {
      return fail("Invalid email or password", 401);
    }

    resetLoginRateLimit(ip);
    await setSessionCookie({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
    await writeAudit({
      actor: { id: user.id, email: user.email, name: user.name, role: user.role },
      action: "LOGIN",
      entity: "User",
      entityId: user.id,
    });

    return ok({ name: user.name, email: user.email, role: user.role });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong.", 500);
  }
}
