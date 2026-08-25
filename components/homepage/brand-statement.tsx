"use client";

import { motion } from "framer-motion";
import { brandStatement } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandStatement() {
  const lines = brandStatement.heading.split("\n");

  return (
    <section className="border-y border-border bg-muted/40 py-20 md:py-28 lg:py-32">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-tight text-primary">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-lg">
            {brandStatement.text}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
