"use client";

import { motion } from "framer-motion";
import { aboutSection, features } from "@/data/homepage";
import { Container } from "@/components/ui/container";

const marks = [
  // corner bracket
  <svg key="corner" viewBox="0 0 40 40" className="h-8 w-8 text-secondary" fill="none" aria-hidden>
    <path d="M4 16V4H16M24 4H36V16M36 24V36H24M16 36H4V24" stroke="currentColor" strokeWidth="1" />
  </svg>,
  // horizontal rule cluster
  <svg key="lines" viewBox="0 0 40 40" className="h-8 w-8 text-secondary" fill="none" aria-hidden>
    <path d="M6 12H34M6 20H28M6 28H22" stroke="currentColor" strokeWidth="1" />
  </svg>,
  // diamond
  <svg key="diamond" viewBox="0 0 40 40" className="h-8 w-8 text-secondary" fill="none" aria-hidden>
    <path d="M20 4L36 20L20 36L4 20Z" stroke="currentColor" strokeWidth="1" />
  </svg>,
  // offset square
  <svg key="offset" viewBox="0 0 40 40" className="h-8 w-8 text-secondary" fill="none" aria-hidden>
    <rect x="6" y="6" width="20" height="20" stroke="currentColor" strokeWidth="1" />
    <rect x="14" y="14" width="20" height="20" stroke="currentColor" strokeWidth="1" />
  </svg>,
];

export function WhyDgLegacy() {
  return (
    <section className="border-y border-border bg-muted/40 py-16 md:py-24">
      <Container>
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="font-display text-3xl tracking-tight text-primary md:text-5xl">
            {aboutSection.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            {aboutSection.description}
          </p>
        </motion.div>

        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className="bg-background px-6 py-10 md:px-8 md:py-12"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
            >
              <div className="mb-6">{marks[index]}</div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
