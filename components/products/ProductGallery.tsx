"use client";

import { useState } from "react";

export function ProductGallery({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const gallery = images.length ? images : [];
  const [active, setActive] = useState(0);
  const current = gallery[active] ?? gallery[0];

  if (!current) return null;

  return (
    <div>
      <div className="overflow-hidden rounded-3xl bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current}
          alt={name}
          className="aspect-square w-full object-cover"
        />
      </div>
      {gallery.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {gallery.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`overflow-hidden rounded-2xl border ${
                index === active ? "border-primary" : "border-transparent"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
