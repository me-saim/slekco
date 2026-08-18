"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@")) {
      toast.error("Enter a valid email address");
      return;
    }
    toast.success("You're on the list. We'll write when there's something worth opening.");
    setEmail("");
  }

  return (
    <section className="border-t border-border bg-surface py-16">
      <Container className="max-w-2xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl">Join the list</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          New drops, restocks, and the occasional note from the studio. No weekly
          noise.
        </p>
        <form
          onSubmit={onSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            aria-label="Email address"
            className="sm:flex-1"
          />
          <Button type="submit" className="sm:w-40">
            Subscribe
          </Button>
        </form>
      </Container>
    </section>
  );
}
