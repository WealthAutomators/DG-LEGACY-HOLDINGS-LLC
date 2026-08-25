"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";

export function CustomerReviews() {
  const featured = testimonials.slice(0, 3);
  const [primary, ...secondary] = featured;

  if (!primary) return null;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div
          className="mb-10 md:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
            Voices
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-tight text-primary md:text-5xl">
            From the rooms.
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          <motion.blockquote
            className="relative border border-border bg-card p-8 md:col-span-7 md:p-10 lg:p-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-2 -right-2 h-full w-full border border-border/60"
            />
            <StarRating rating={primary.rating} showCount={false} size="sm" />
            <p className="relative mt-6 font-display text-xl leading-snug text-primary md:text-2xl lg:text-[1.75rem]">
              &ldquo;{primary.text}&rdquo;
            </p>
            <footer className="relative mt-8 border-t border-border pt-5">
              <cite className="not-italic">
                <span className="font-heading text-sm font-semibold tracking-wide text-primary">
                  {primary.name}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">{primary.location}</span>
                {primary.productPurchased && (
                  <span className="mt-2 block font-heading text-[10px] uppercase tracking-[0.18em] text-secondary">
                    Purchased · {primary.productPurchased}
                  </span>
                )}
              </cite>
            </footer>
          </motion.blockquote>

          <div className="flex flex-col gap-4 md:col-span-5 md:gap-5">
            {secondary.map((t, index) => (
              <motion.blockquote
                key={t.id}
                className={cn(
                  "flex flex-1 flex-col border border-border bg-muted/50 p-6 md:p-7",
                  index === 1 && "bg-card"
                )}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
              >
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer className="mt-5">
                  <cite className="not-italic">
                    <span className="font-heading text-sm font-medium text-primary">{t.name}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{t.location}</span>
                    {t.productPurchased && (
                      <span className="mt-2 block font-heading text-[10px] uppercase tracking-[0.18em] text-secondary">
                        Purchased · {t.productPurchased}
                      </span>
                    )}
                  </cite>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
