import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Award, Heart, ShoppingBag } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our Story">
            <p>
              {company.name} was built as a curated marketplace for modern everyday living —
              bringing together useful products, thoughtful upgrades and unexpected finds across
              electronics, home, travel, wellness and more.
            </p>
            <p className="mt-4">
              Based in {company.address.city}, {company.address.state}, we select products for
              usefulness, design and everyday fit. Every item in our catalog is chosen with care,
              and our team is dedicated to a calm, reliable shopping experience from browsing to
              checkout.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShoppingBag, title: "Curated Selection", desc: "12+ categories of useful goods for modern everyday living." },
            { icon: Award, title: "Everyday Value", desc: "Products selected for quality, usefulness, and fair pricing." },
            { icon: Heart, title: "Reliable Shopping", desc: "30-day returns, clear policies, and responsive support." },
            { icon: Check, title: "Fresh Finds", desc: "New arrivals chosen regularly for how you live now." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-border">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-heading font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What Our Customers Say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {testimonials.map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                {t.productPurchased && (
                  <p className="mt-1 font-heading text-[11px] uppercase tracking-[0.14em] text-secondary">
                    {t.productPurchased}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop Our Collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
