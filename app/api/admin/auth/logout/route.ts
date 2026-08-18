import { ok } from "@/lib/api";
import { writeAudit } from "@/lib/admin/audit";
import { requireAdminApi } from "@/lib/auth/guard";
import { clearSessionCookie } from "@/lib/auth/session";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  await writeAudit({
    actor: auth.session,
    action: "LOGOUT",
    entity: "User",
    entityId: auth.session.id,
  });
  await clearSessionCookie();
  return ok({ ok: true });
}

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;
  return ok(auth.session);
}
