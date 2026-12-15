"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { extractKeySpecs, formatHpRange } from "@/lib/productSpecs";

export default function ProductCard({ product, view = "grid" }) {
  const categoryName = product.category?.name;
  const subName = product.subcategory?.name;
  const keySpecs = extractKeySpecs(product);
  const hpRange = formatHpRange(product);
  const quoteHref = `/contact?type=quote&product=${encodeURIComponent(
    hpRange ? `${product.name} (${hpRange})` : product.name
  )}`;

  if (view === "list") {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-crimson/40 hover:shadow-lg sm:flex-row">
        <Link
          href={`/products/${product.slug}`}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100 sm:aspect-auto sm:w-64"
        >
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="(max-width:640px) 100vw, 256px"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full min-h-[160px] items-center justify-center text-sm text-muted">
              No image
            </div>
          )}
          {product.oil_free ? (
            <span className="absolute top-3 left-3 rounded-md bg-crimson px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
              Oil-Free
            </span>
          ) : null}
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-wider">
              {categoryName ? (
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-muted">
                  {categoryName}
                </span>
              ) : null}
              {subName ? (
                <span className="rounded-md border border-crimson/30 bg-crimson/5 px-2 py-0.5 text-crimson">
                  {subName}
                </span>
              ) : null}
            </div>
            <Link href={`/products/${product.slug}`} className="mt-2 block">
              <h3 className="font-display text-xl font-semibold text-ink transition group-hover:text-crimson">
                {product.name}
              </h3>
            </Link>
            {hpRange ? (
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-crimson">
                {hpRange}
              </p>
            ) : null}
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
              {product.short_description}
            </p>

            {keySpecs.length ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {keySpecs.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                      {s.label}
                    </p>
                    <p className="mt-0.5 truncate font-display text-xs font-semibold text-ink">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition hover:text-crimson"
            >
              View Technical Specs
              <ArrowRight className="h-3.5 w-3.5 text-crimson" />
            </Link>
            <Link
              href={quoteHref}
              className="inline-flex items-center gap-1 rounded-lg bg-carbon px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-crimson"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-crimson/40 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            No image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        {product.oil_free ? (
          <span className="absolute top-3 left-3 rounded-md bg-crimson px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
            Oil-Free
          </span>
        ) : null}
        <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink opacity-0 shadow transition group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
            {categoryName ? (
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5">
                {categoryName}
              </span>
            ) : null}
            {subName ? (
              <span className="rounded-md border border-crimson/30 bg-crimson/5 px-2 py-0.5 text-crimson">
                {subName}
              </span>
            ) : null}
          </div>

          <Link href={`/products/${product.slug}`} className="mt-2.5 block">
            <h3 className="font-display text-lg font-semibold text-ink transition group-hover:text-crimson">
              {product.name}
            </h3>
          </Link>
          {hpRange ? (
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-crimson">
              {hpRange}
            </p>
          ) : null}
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {product.short_description}
          </p>

          {keySpecs.length ? (
            <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
              {keySpecs.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-1.5"
                >
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-muted">
                    {s.label}
                  </p>
                  <p className="mt-0.5 truncate font-display text-[11px] font-semibold text-ink">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition hover:text-crimson"
          >
            View Specs
            <ArrowRight className="h-3.5 w-3.5 text-crimson transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={quoteHref}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-crimson hover:bg-crimson hover:text-white"
          >
            Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
