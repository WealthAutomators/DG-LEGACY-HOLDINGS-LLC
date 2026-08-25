"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs);

  return (
    <section className="border-y border-border bg-muted/20 py-16 md:py-24">
      <Container>
        <motion.div
          className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
              Favorites
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-primary md:text-5xl">
              MOST WANTED
            </h2>
          </div>
          <Link
            href="/best-sellers"
            className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-secondary transition-colors hover:text-accent"
          >
            Shop bestsellers →
          </Link>
        </motion.div>

        {/* Masonry via CSS columns — not a uniform 4-col grid */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-7">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="mb-5 break-inside-avoid lg:mb-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
