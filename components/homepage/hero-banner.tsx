"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];
  if (!slide) return null;

  const lines = slide.headline.split("\n");

  return (
    <section className="relative overflow-hidden bg-background pb-16 pt-8 md:pb-24 md:pt-12 lg:pb-28 lg:pt-14">
      <Container className="relative">
        {/* Vertical brand label */}
        <motion.div
          className="pointer-events-none absolute left-2 top-28 z-20 hidden lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <span
            className="font-heading text-[10px] font-medium uppercase tracking-[0.35em] text-secondary"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            DG / MODERN LIVING
          </span>
        </motion.div>

        {/* Number marker */}
        <motion.span
          className="absolute right-4 top-0 z-20 font-heading text-xs font-medium tracking-[0.2em] text-secondary md:right-6"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          01 / 04
        </motion.span>

        <div className="relative pl-0 lg:pl-10">
          {/* Architectural image frame with Warm Stone whitespace */}
          <div className="relative mx-auto max-w-5xl lg:mr-4 lg:ml-[6%] lg:max-w-none">
            <motion.div
              className="relative aspect-[4/5] w-full overflow-hidden border border-border sm:aspect-[16/11] md:aspect-[16/10]"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={slide.image}
                alt={slide.headline.replace(/\n/g, " ")}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 75vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </motion.div>

            {/* Offset outer frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-3 -right-3 hidden h-[calc(100%-0.5rem)] w-[calc(100%-0.5rem)] border border-border/80 md:block lg:-bottom-4 lg:-right-4"
            />
          </div>

          {/* Headline overlapping / outside the image frame */}
          <div className="relative z-10 mt-8 max-w-xl md:-mt-32 md:ml-0 lg:-mt-40 lg:max-w-2xl">
            <motion.h1
              className="font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.92] tracking-tight text-primary"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            >
              {lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base md:mt-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
            >
              {slide.description}
            </motion.p>

            <motion.div
              className="mt-7 flex flex-wrap gap-3 md:mt-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
            >
              <Button asChild size="lg" variant="accent">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button asChild size="lg" variant="outline">
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
