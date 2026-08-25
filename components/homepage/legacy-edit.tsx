"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { featuredCollection, legacyEdit } from "@/data/homepage";
import { getProductBySlug, getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function LegacyEdit() {
  const feature = getProductBySlug(legacyEdit.featureSlug);
  const supporting = getProductsBySlugs(legacyEdit.supportingSlugs);

  if (!feature) return null;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div
          className="mb-10 max-w-xl md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
            Curated
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-tight text-primary md:text-5xl">
            {featuredCollection.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">{featuredCollection.description}</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Oversized feature product */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ProductCard product={feature} />
          </motion.div>

          {/* Lifestyle image + supporting products */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              className="relative aspect-[16/10] overflow-hidden border border-border md:aspect-[16/9]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Image
                src={legacyEdit.lifestyleImage}
                alt="Legacy Edit lifestyle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 md:bottom-7 md:left-7">
                <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-primary-foreground/80">
                  In situ
                </p>
                <p className="mt-1 max-w-sm font-display text-xl text-primary-foreground md:text-2xl">
                  Pieces that settle into the room.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
              {supporting.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.12 + index * 0.06 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            <Link
              href={`/categories/${featuredCollection.categorySlug}`}
              className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-secondary transition-colors hover:text-accent"
            >
              View the edit →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
