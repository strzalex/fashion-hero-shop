"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="px-4 md:px-8 lg:px-12 py-16 bg-cream-light">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.8px] text-warm-gray mb-2">
          NEWSLETTER
        </p>
        <h3 className="text-2xl font-normal text-charcoal mb-3">
          Bądź pierwszy, gdy pojawią się nowości
        </h3>
        <p className="text-sm text-warm-gray leading-relaxed mb-6">
          Zapisz się, a damy Ci znać o premierach i wyróżnionych produktach — jako pierwszy.
        </p>

        {submitted ? (
          <p className="text-base font-medium text-charcoal" role="status">
            Dzięki! Odezwiemy się.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="twoj@email.pl"
              aria-label="Adres e-mail"
              className="h-9 w-full sm:w-72 rounded-lg border border-charcoal/20 bg-white px-3 text-sm text-charcoal outline-none transition-colors focus:border-charcoal"
            />
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Zapisz mnie
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
