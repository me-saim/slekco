"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/lib/admin/client";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      await adminFetch("/api/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      toast.success("Welcome back");
      router.push(searchParams.get("next") || "/admin");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign in failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md rounded-3xl border border-border bg-surface p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        Slekco operations
      </p>
      <h1 className="mt-2 font-display text-4xl">Sign in</h1>
      <p className="mt-2 text-sm text-muted">Staff only. Sessions last seven days.</p>
      <label className="mt-8 block text-sm">
        <span className="mb-1.5 block font-medium">Email</span>
        <Input name="email" type="email" required className="rounded-xl" />
      </label>
      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block font-medium">Password</span>
        <Input name="password" type="password" required minLength={8} className="rounded-xl" />
      </label>
      <Button type="submit" disabled={pending} className="mt-6 w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-full place-items-center px-4 py-16">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
