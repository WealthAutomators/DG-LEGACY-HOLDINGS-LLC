"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div
          className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
              New
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-primary md:text-5xl">
              JUST IN
            </h2>
          </div>
          <Link
            href="/new-arrivals"
            className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-secondary transition-colors hover:text-accent"
          >
            View all arrivals →
          </Link>
        </motion.div>
      </Container>

      <div className="architectural-scroll overflow-x-auto pb-4">
        <div className="flex w-max gap-4 px-4 sm:gap-5 sm:px-6 lg:gap-6 lg:px-[max(2rem,calc((100vw-1400px)/2+2rem))]">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="w-[240px] shrink-0 sm:w-[260px] md:w-[280px]"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
          <div className="w-2 shrink-0 sm:w-4" aria-hidden />
        </div>
      </div>
    </section>
  );
}
