"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ product }) {
  const images = [
    product.image_url,
    ...((Array.isArray(product.gallery_urls) && product.gallery_urls) || []),
  ].filter(Boolean);

  const [active, setActive] = useState(0);
  const current = images[active] || null;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
        {current ? (
          <Image
            src={current}
            alt={product.name}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">No image</div>
        )}
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-md border ${
                i === active ? "border-crimson" : "border-slate-200"
              }`}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
