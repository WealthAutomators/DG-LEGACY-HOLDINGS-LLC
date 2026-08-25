"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { dealsEndTime, limitedSelection } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { calculateDiscount, formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CountdownTimer } from "@/components/ui/countdown-timer";

export function LimitedSelection() {
  const product = getProductBySlug(limitedSelection.productSlug);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount
    ? calculateDiscount(product.price, product.salePrice!)
    : 0;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-24">
      <Container>
        <motion.div
          className="mb-10 md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-highlight">
            {limitedSelection.label}
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-tight md:text-5xl">
            SELECTED FOR NOW.
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden border border-white/10 sm:aspect-[5/4] lg:aspect-auto lg:min-h-[480px]"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <Image
              src={limitedSelection.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            className="flex flex-col justify-center border border-white/10 bg-primary p-6 md:p-10"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <p className="font-heading text-[11px] uppercase tracking-[0.28em] text-highlight">
              Timed offer
            </p>
            <Link href={`/product/${product.slug}`}>
              <h3 className="mt-4 font-display text-2xl tracking-tight transition-colors hover:text-highlight md:text-3xl">
                {product.name}
              </h3>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/70 md:text-base">
              {limitedSelection.description}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              {hasDiscount ? (
                <>
                  <span className="font-heading text-2xl font-semibold text-highlight">
                    {formatPrice(product.salePrice!)}
                  </span>
                  <span className="text-base text-primary-foreground/45 line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="border border-accent/60 px-2 py-0.5 font-heading text-xs tracking-wide text-accent">
                    −{discountPercent}%
                  </span>
                </>
              ) : (
                <span className="font-heading text-2xl font-semibold">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <div className="mt-8">
              <p className="mb-3 font-heading text-[10px] uppercase tracking-[0.22em] text-primary-foreground/50">
                Ends in
              </p>
              <CountdownTimer endTime={dealsEndTime} inverted />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                size="lg"
                variant="accent"
                onClick={handleAdd}
                className="min-w-[160px]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Link href={`/product/${product.slug}`}>View details</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
