"use client";

import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import { adminFetch } from "@/lib/admin/client";
import { toast } from "sonner";

export function CsvUpload({ onDone }: { onDone: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);

  async function upload(file: File) {
    setPending(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const result = await adminFetch<{
        created: number;
        errors: { row: number; message: string }[];
      }>("/api/admin/products/bulk-upload", {
        method: "POST",
        body: form,
      });
      if (result.created) toast.success(`Imported ${result.created} products`);
      if (result.errors.length) {
        toast.error(
          `${result.errors.length} row(s) failed. First: row ${result.errors[0].row} — ${result.errors[0].message}`,
        );
      }
      if (!result.created && !result.errors.length) toast.message("No rows imported");
      onDone();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setPending(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function download(path: string, filename: string) {
    const response = await fetch(path, { credentials: "same-origin" });
    if (!response.ok) {
      toast.error("Download failed");
      return;
    }
    const blob = await response.blob();
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(href);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
        }}
      />
      <Button
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={() => inputRef.current?.click()}
      >
        {pending ? "Uploading…" : "Bulk upload CSV"}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => void download("/api/admin/products/template", "slekco-products-template.csv")}
      >
        Template
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => void download("/api/admin/products/export", "slekco-products.csv")}
      >
        Export
      </Button>
    </div>
  );
}
