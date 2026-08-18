"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl">Something went wrong.</h1>
      <p className="mt-3 text-sm text-muted">
        The page could not be loaded. Check your database connection and try again.
      </p>
      <Button onClick={reset} className="mt-6">
        Try again
      </Button>
    </Container>
  );
}
