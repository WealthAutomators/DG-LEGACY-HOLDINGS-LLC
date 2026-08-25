"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { featuredRooms } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const roomLayouts = [
  "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-full",
  "md:col-span-5 md:row-start-1 md:col-start-8 aspect-[5/4] md:aspect-auto md:h-full",
  "md:col-span-5 md:row-start-2 md:col-start-8 aspect-[5/4] md:aspect-auto md:h-full",
  "md:col-span-12 md:row-start-3 aspect-[16/7] md:aspect-auto md:h-full",
] as const;

export function FeaturedRooms() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div
          className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="font-heading text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
              Destinations
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-primary md:text-4xl">
              Spaces we dress.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Four ways to live with the collection — home, work, weekend, and away.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:grid-rows-[minmax(240px,28vh)_minmax(240px,28vh)_minmax(260px,32vh)] md:gap-4">
          {featuredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              className={cn("group relative overflow-hidden", roomLayouts[index])}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <Link href={room.href} className="absolute inset-0 block">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
                  <div className="transition-transform duration-500 ease-out group-hover:translate-x-1">
                    <h3 className="font-heading text-lg font-semibold tracking-wide text-primary-foreground md:text-xl">
                      {room.title}
                    </h3>
                    <p className="mt-1 max-w-xs text-sm text-primary-foreground/75">
                      {room.description}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary-foreground/40 text-primary-foreground transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-accent group-hover:bg-accent">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
