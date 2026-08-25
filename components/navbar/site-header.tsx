"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar/navbar";
import { announcementBar } from "@/data/homepage";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "sticky top-0 z-50 transition-[border-color] duration-300",
        scrolled ? "border-b border-border" : "border-b border-transparent"
      )}
    >
      <div className="bg-primary px-4 py-1.5 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p className="font-heading text-[10px] font-medium uppercase tracking-[0.22em] sm:text-[11px]">
            {announcementBar}
          </p>
          <Link
            href="/contact"
            className="font-heading shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-primary-foreground/75 transition-colors hover:text-highlight sm:text-[11px]"
          >
            Customer Care
          </Link>
        </div>
      </div>
      <Navbar compact={scrolled} />
    </div>
  );
}
