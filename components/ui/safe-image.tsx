"use client";

import { catalogueImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { ImageOff } from "lucide-react";
import { useEffect, useState } from "react";

export function SafeImage({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const resolved = catalogueImage(src);
  const [failed, setFailed] = useState(!resolved);

  useEffect(() => {
    setFailed(!resolved);
  }, [resolved]);

  if (failed) {
    return (
      <span
        className={cn(
          "flex items-center justify-center bg-foreground/[0.04] text-muted",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 opacity-40" aria-hidden />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolved}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
