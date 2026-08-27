"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch, type Paginated } from "@/lib/admin/client";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Column<T> = {
  header: string;
  render: (row: T) => React.ReactNode;
  className?: string;
};

export function ResourceTable<T extends { id: string }>({
  endpoint,
  columns,
  bulkDeleteEndpoint,
  extraQuery,
  searchPlaceholder = "Search",
  onCreate,
  createLabel = "New",
  toolbar,
  rowActions,
}: {
  endpoint: string;
  columns: Column<T>[];
  bulkDeleteEndpoint?: string;
  extraQuery?: Record<string, string>;
  searchPlaceholder?: string;
  onCreate?: () => void;
  createLabel?: string;
  toolbar?: React.ReactNode;
  rowActions?: (row: T) => React.ReactNode;
}) {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Paginated<T> | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const extraKey = JSON.stringify(extraQuery ?? {});

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), pageSize: "20" });
    if (submittedSearch) params.set("search", submittedSearch);
    const extra = JSON.parse(extraKey) as Record<string, string>;
    Object.entries(extra).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });

    fetch(`${endpoint}?${params}`, {
      signal: controller.signal,
      credentials: "same-origin",
    })
      .then(async (response) => {
        const json = await response.json();
        if (!response.ok || !json.success) {
          throw new Error(json.error ?? "Failed to load");
        }
        return json.data as Paginated<T>;
      })
      .then((json) => {
        setData(json);
        setSelected([]);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Failed to load");
      });

    return () => controller.abort();
  }, [endpoint, extraKey, page, submittedSearch, reloadToken]);

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / (data?.pageSize ?? 20)));
  const colSpan =
    columns.length + (bulkDeleteEndpoint ? 1 : 0) + (rowActions ? 1 : 0);

  async function bulkDelete() {
    if (!bulkDeleteEndpoint) return;
    setPending(true);
    try {
      const result = await adminFetch<{ deleted: number; skipped: string[] }>(
        bulkDeleteEndpoint,
        { method: "POST", body: JSON.stringify({ ids: selected }) },
      );
      toast.success(
        result.skipped.length
          ? `Deleted ${result.deleted}, skipped ${result.skipped.length}`
          : `Deleted ${result.deleted}`,
      );
      setConfirm(false);
      setReloadToken((n) => n + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <form
          className="flex-1"
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            setSubmittedSearch(search);
          }}
        >
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            className="rounded-xl"
          />
        </form>
        {toolbar}
        {onCreate ? (
          <Button onClick={onCreate} className="sm:w-auto">
            {createLabel}
          </Button>
        ) : null}
      </div>

      {selected.length > 0 && bulkDeleteEndpoint ? (
        <div className="mb-3 flex items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3 text-sm">
          <span>{selected.length} selected</span>
          <Button variant="accent" size="sm" onClick={() => setConfirm(true)}>
            Delete selected
          </Button>
        </div>
      ) : null}

      {error ? (
        <p className="rounded-2xl border border-border bg-surface px-4 py-8 text-center text-sm text-accent">
          {error}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-border bg-surface">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wider text-muted">
              <tr>
                {bulkDeleteEndpoint ? (
                  <th className="w-12 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={items.length > 0 && selected.length === items.length}
                      onChange={(event) =>
                        setSelected(event.target.checked ? items.map((row) => row.id) : [])
                      }
                      aria-label="Select all"
                    />
                  </th>
                ) : null}
                {columns.map((column) => (
                  <th key={column.header} className={`px-4 py-3 font-medium ${column.className ?? ""}`}>
                    {column.header}
                  </th>
                ))}
                {rowActions ? (
                  <th className="sticky right-0 bg-surface px-4 py-3 text-right font-medium shadow-[-12px_0_12px_-12px_rgba(22,20,17,0.18)]">
                    Actions
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={colSpan} className="px-4 py-16 text-center text-muted">
                    No records found.
                  </td>
                </tr>
              ) : (
                items.map((row) => (
                  <tr key={row.id} className="group border-t border-border/70 hover:bg-background/70">
                    {bulkDeleteEndpoint ? (
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selected.includes(row.id)}
                          onChange={(event) =>
                            setSelected((current) =>
                              event.target.checked
                                ? [...current, row.id]
                                : current.filter((id) => id !== row.id),
                            )
                          }
                          aria-label="Select row"
                        />
                      </td>
                    ) : null}
                    {columns.map((column) => (
                      <td key={column.header} className={`px-4 py-3 ${column.className ?? ""}`}>
                        {column.render(row)}
                      </td>
                    ))}
                    {rowActions ? (
                      <td className="sticky right-0 bg-surface px-4 py-3 text-right whitespace-nowrap shadow-[-12px_0_12px_-12px_rgba(22,20,17,0.18)] group-hover:bg-background/70">
                        {rowActions(row)}
                      </td>
                    ) : null}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between text-sm text-muted">
        <span>
          {total} record{total === 1 ? "" : "s"}
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirm}
        title="Delete selected?"
        body="This cannot be undone. Records that are still referenced (for example products on orders) will be skipped."
        pending={pending}
        onClose={() => setConfirm(false)}
        onConfirm={bulkDelete}
      />
    </div>
  );
}
