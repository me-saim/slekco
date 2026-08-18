"use client";

import { ResourceTable } from "@/components/admin/ResourceTable";
import { formatDate } from "@/lib/format";

type AuditRow = {
  id: string;
  actorEmail: string | null;
  action: string;
  entity: string;
  entityId: string | null;
  createdAt: string;
};

export default function AdminAuditPage() {
  return (
    <div>
      <h1 className="font-display text-4xl">Audit log</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Staff actions on catalogue, orders, and CRM records.
      </p>
      <ResourceTable<AuditRow>
        endpoint="/api/admin/audit"
        searchPlaceholder="Unused"
        columns={[
          { header: "When", render: (row) => formatDate(row.createdAt) },
          { header: "Actor", render: (row) => row.actorEmail ?? "—" },
          { header: "Action", render: (row) => row.action },
          { header: "Entity", render: (row) => row.entity },
          { header: "Id", render: (row) => row.entityId ?? "—" },
        ]}
      />
    </div>
  );
}
