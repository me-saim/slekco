import { fail } from "@/lib/api";
import { getSession, type SessionUser } from "@/lib/auth/session";
import { NextResponse } from "next/server";

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export async function requireAdminApi(request: Request): Promise<
  | { session: SessionUser; error?: never }
  | { session?: never; error: NextResponse }
> {
  if (request.method !== "GET" && request.method !== "HEAD" && !isSameOrigin(request)) {
    return { error: fail("Invalid request origin", 403) };
  }

  const session = await getSession();
  if (!session) {
    return { error: fail("Unauthorized", 401) };
  }

  return { session };
}
