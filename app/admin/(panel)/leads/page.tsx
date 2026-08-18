"use client";

import { ResourceTable } from "@/components/admin/ResourceTable";
import { StatusPill } from "@/components/admin/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { formatDate } from "@/lib/format";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

type LeadRow = {
  id: string;
  name: string;
  email: string;
  subject: string;
  status: string;
  createdAt: string;
};

const statuses = ["", "NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"];

export default function AdminLeadsPage() {
  const [status, setStatus] = useState("");
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await adminFetch("/api/admin/leads", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          subject: form.get("subject"),
          message: form.get("message"),
        }),
      });
      toast.success("Lead created");
      event.currentTarget.reset();
      setOpen(false);
      setTick((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    }
  }

  async function convert(id: string) {
    try {
      await adminFetch(`/api/admin/leads/${id}/convert`, { method: "POST" });
      toast.success("Converted to customer");
      setTick((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Convert failed");
    }
  }

  async function setLeadStatus(id: string, next: string) {
    try {
      await adminFetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      setTick((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed");
    }
  }

  return (
    <div>
      <h1 className="font-display text-4xl">Leads</h1>
      <p className="mt-2 mb-6 text-sm text-muted">
        Contact-form pipeline. Convert a won lead into a customer record.
      </p>
      {open ? (
        <form
          onSubmit={onSubmit}
          className="mb-6 space-y-3 rounded-3xl border border-border bg-surface p-5"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Input name="name" required placeholder="Name" className="rounded-xl" />
            <Input name="email" type="email" required placeholder="Email" className="rounded-xl" />
          </div>
          <Input name="subject" required placeholder="Subject" className="rounded-xl" />
          <textarea
            name="message"
            required
            minLength={10}
            rows={4}
            placeholder="Message"
            className="w-full rounded-2xl border border-border px-4 py-3 text-sm"
          />
          <div className="flex gap-2">
            <Button type="submit">Create lead</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}
      <ResourceTable<LeadRow>
        key={`${tick}-${status}`}
        endpoint="/api/admin/leads"
        bulkDeleteEndpoint="/api/admin/leads/bulk-delete"
        extraQuery={{ status }}
        searchPlaceholder="Search leads"
        createLabel="New lead"
        onCreate={() => setOpen(true)}
        toolbar={
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-11 rounded-xl border border-border bg-surface px-3 text-sm"
          >
            {statuses.map((value) => (
              <option key={value || "all"} value={value}>
                {value ? value.toLowerCase() : "All statuses"}
              </option>
            ))}
          </select>
        }
        columns={[
          {
            header: "Lead",
            render: (row) => (
              <div>
                <p className="font-medium">{row.name}</p>
                <p className="text-xs text-muted">{row.email}</p>
              </div>
            ),
          },
          { header: "Subject", render: (row) => row.subject },
          { header: "Status", render: (row) => <StatusPill value={row.status} /> },
          { header: "Received", render: (row) => formatDate(row.createdAt) },
          {
            header: "",
            render: (row) => (
              <div className="flex flex-wrap justify-end gap-2">
                <select
                  defaultValue={row.status}
                  onChange={(e) => setLeadStatus(row.id, e.target.value)}
                  className="h-9 rounded-full border border-border bg-surface px-2 text-xs"
                >
                  {statuses.filter(Boolean).map((value) => (
                    <option key={value} value={value}>
                      {value.toLowerCase()}
                    </option>
                  ))}
                </select>
                <Button size="sm" variant="outline" onClick={() => convert(row.id)}>
                  Convert
                </Button>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
