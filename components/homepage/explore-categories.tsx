"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

function padIndex(n: number) {
  return n.toString().padStart(2, "0");
}

export function ExploreCategories() {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "1");
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <section className="border-y border-border bg-muted/30 py-16 md:py-24">
      <Container>
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
            Browse
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-tight text-primary md:text-5xl">
            SHOP THE COLLECTION
          </h2>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(280px,380px)] lg:gap-16">
          <ul className="divide-y divide-border border-y border-border">
            {categories.map((category, index) => {
              const isActive = category.id === activeId;
              return (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="group flex items-baseline gap-4 py-4 transition-colors md:gap-8 md:py-5"
                    onMouseEnter={() => setActiveId(category.id)}
                    onFocus={() => setActiveId(category.id)}
                  >
                    <span
                      className={`font-heading text-xs tracking-[0.2em] transition-colors ${
                        isActive ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      {padIndex(index + 1)}
                    </span>
                    <span
                      className={`font-display text-2xl tracking-tight transition-colors md:text-3xl lg:text-4xl ${
                        isActive ? "text-primary" : "text-secondary/80 group-hover:text-primary"
                      }`}
                    >
                      {category.name}
                    </span>
                    <span
                      className={`ml-auto hidden font-heading text-xs tracking-wide text-muted-foreground transition-opacity sm:block ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      }`}
                    >
                      {category.productCount} pieces
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-sm overflow-hidden border border-border bg-card lg:sticky lg:top-28 lg:mx-0 lg:block">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={active.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                >
                  <Image
                    src={active.image}
                    alt={active.name}
                    fill
                    className="object-cover"
                    sizes="380px"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/60 to-transparent p-5">
                    <p className="font-heading text-xs uppercase tracking-[0.2em] text-primary-foreground/80">
                      {active.name}
                    </p>
                    <p className="mt-1 text-sm text-primary-foreground/70">{active.description}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
