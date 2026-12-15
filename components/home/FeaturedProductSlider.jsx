"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import Slider from "@/components/ui/Slider";
import { extractKeySpecs, formatHpRange } from "@/lib/productSpecs";

export default function FeaturedProductSlider({ products = [] }) {
  const reduce = useReducedMotion();
  const list = products.length ? products : [];

  if (!list.length) return null;

  return (
    <Slider
      items={list}
      autoPlay
      interval={5500}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-carbon-soft shadow-2xl"
    >
      {({ index, item: product, prev, next, setIndex, count }) => {
        const category = product.category?.name;
        const sub = product.subcategory?.name;
        const keySpecs = extractKeySpecs(product);
        const hpRange = formatHpRange(product);

        return (
          <div className="relative">
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden bg-carbon lg:aspect-auto lg:min-h-[460px]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(239,68,68,0.14),transparent_70%)]" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={product.slug}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        sizes="(max-width:1024px) 100vw, 50vw"
                        className="object-cover"
                        priority={index === 0}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-carbon text-silver">
                        No image
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon-soft via-carbon-soft/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-carbon-soft" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative flex flex-col justify-between p-6 text-white md:p-10 lg:p-12">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
                      Featured · {String(index + 1).padStart(2, "0")} /{" "}
                      {String(count).padStart(2, "0")}
                    </p>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-silver transition hover:text-white"
                    >
                      All Models <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={product.slug + "-copy"}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-wider text-silver">
                        {category ? (
                          <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1">
                            {category}
                          </span>
                        ) : null}
                        {sub ? (
                          <span className="rounded-md border border-crimson/40 bg-crimson/10 px-2.5 py-1 text-crimson">
                            {sub}
                          </span>
                        ) : null}
                        {product.oil_free ? (
                          <span className="rounded-md bg-crimson px-2.5 py-1 text-white">
                            Oil-Free
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                        {product.name}
                      </h3>
                      {hpRange ? (
                        <p className="mt-2 text-sm font-semibold text-crimson">{hpRange}</p>
                      ) : null}
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-silver md:text-base">
                        {product.short_description}
                      </p>

                      {keySpecs.length ? (
                        <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                          {keySpecs.map((spec) => (
                            <div
                              key={spec.label}
                              className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                            >
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-silver/70">
                                {spec.label}
                              </p>
                              <p className="mt-1 font-display text-sm font-semibold text-white">
                                {spec.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      <div className="mt-7 flex flex-wrap gap-3">
                        <Button href={`/products/${product.slug}`}>View Specs</Button>
                        <Button
                          href={`/contact?type=quote&product=${encodeURIComponent(
                            hpRange ? `${product.name} (${hpRange})` : product.name
                          )}`}
                          variant="ghost"
                        >
                          Request Quote
                        </Button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous product"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-crimson hover:bg-crimson/10 hover:text-crimson"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next product"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-crimson hover:bg-crimson/10 hover:text-crimson"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="ml-2 flex flex-wrap gap-2">
                    {list.map((p, i) => (
                      <button
                        key={p.slug}
                        type="button"
                        aria-label={`Go to ${p.name}`}
                        onClick={() => setIndex(i)}
                        className={`h-1.5 rounded-full transition-all ${
                          i === index ? "w-8 bg-crimson" : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {!reduce && count > 1 ? (
              <div className="h-0.5 w-full bg-white/5">
                <motion.div
                  key={index}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.5, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full bg-crimson/80"
                />
              </div>
            ) : null}
          </div>
        );
      }}
    </Slider>
  );
}
