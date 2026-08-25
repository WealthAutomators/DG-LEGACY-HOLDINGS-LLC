"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { newsletter } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-secondary py-16 text-primary-foreground md:py-24">
      <Container>
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="font-display text-3xl tracking-tight md:text-5xl">
            {newsletter.title}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/75 md:text-base">
            {newsletter.description}
          </p>

          {submitted ? (
            <p className="mt-10 font-heading text-sm tracking-wide text-highlight">
              Thank you for subscribing.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <Input
                type="email"
                placeholder={newsletter.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 flex-1 rounded-sm border-primary-foreground/20 bg-primary/20 text-primary-foreground placeholder:text-primary-foreground/45 focus-visible:ring-accent"
              />
              <Button type="submit" size="lg" variant="accent" className="shrink-0 rounded-sm">
                {newsletter.buttonText}
              </Button>
            </form>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
