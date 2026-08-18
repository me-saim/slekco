import { prisma } from "@/lib/prisma";
import type { SessionUser } from "@/lib/auth/session";
import type { Prisma } from "@prisma/client";

export async function writeAudit(input: {
  actor?: SessionUser | null;
  action: string;
  entity: string;
  entityId?: string | null;
  metadata?: Prisma.InputJsonValue;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: input.actor?.id,
        actorEmail: input.actor?.email,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId ?? undefined,
        metadata: input.metadata,
      },
    });
  } catch (error) {
    console.error("audit write failed", error);
  }
}
