"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contactSchema } from "@/lib/validations";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message"),
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        next[key] = issue.message;
      });
      setErrors(next);
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await response.json();
      if (!response.ok || !json.success) {
        throw new Error(json.error ?? "Something went wrong.");
      }
      toast.success("Message sent. We'll get back to you shortly.");
      event.currentTarget.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Field label="Name" error={errors.name}>
        <Input name="name" required placeholder="Your name" />
      </Field>
      <Field label="Email" error={errors.email}>
        <Input name="email" type="email" required placeholder="you@email.com" />
      </Field>
      <Field label="Subject" error={errors.subject}>
        <Input name="subject" required placeholder="How can we help?" />
      </Field>
      <Field label="Message" error={errors.message}>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell us a little more…"
          className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
        />
      </Field>
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-accent">{error}</span> : null}
    </label>
  );
}
