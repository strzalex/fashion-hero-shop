"use client";

import { useState } from "react";
import Link from "next/link";

export default function MarathonLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Podaj prawidłowy adres e-mail");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#ece9e2] text-[#212121]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 md:px-16">
        <Link
          href="/"
          className="text-base font-medium tracking-[0.2em] uppercase"
        >
          Fashion<span className="text-[#8b6b4a]">Hero</span>
        </Link>
        <p className="hidden text-[11px] tracking-[0.3em] uppercase text-[#6b6b6b] md:block">
          Premiera · Limitowana edycja
        </p>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 text-center md:px-16">
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#212121] via-[#333333] to-[#212121]"
          aria-hidden
        />

        <div className="relative z-10 max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.5em] uppercase text-white/50">
            FashionHero Running · 2026
          </p>

          <h1 className="mt-8 text-5xl font-light leading-[0.95] tracking-tight text-white md:text-7xl lg:text-8xl">
            Stride
            <br />
            <span className="font-normal italic text-[#c4a87a]">Zero.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-white/70">
            But stworzony dla maratończyków amatorów, którzy chcą przebiec swój
            najlepszy maraton. Lekki jak chmura, wspierający jak trener.
          </p>

          <p className="mt-6 text-3xl font-light tabular-nums text-white">
            1 899 zł
          </p>
          <p className="mt-1 text-xs text-white/40">
            Premiera wiosna 2026 · Limitowana seria 500 par
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <div className="h-12 w-px animate-pulse bg-gradient-to-b from-transparent to-white/30" />
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 md:px-16 md:py-28">
        <p className="text-center text-[11px] tracking-[0.4em] uppercase text-[#6b6b6b]">
          Technologia
        </p>
        <h2 className="mt-4 text-center text-3xl font-light tracking-tight md:text-4xl">
          Zaprojektowany do <em className="not-italic text-[#8b6b4a]">42,195 km</em>
        </h2>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          <Feature
            number="01"
            title="CloudFoam™ Midsole"
            description="Pianka nowej generacji pochłania 40% więcej energii i zwraca ją przy każdym kroku. Twoje nogi poczują różnicę po 30. kilometrze."
          />
          <Feature
            number="02"
            title="198 gramów"
            description="Jeden z najlżejszych butów maratońskich na rynku. Ultralekkia siatka z recyklingu zapewnia wentylację i minimalizuje wagę."
          />
          <Feature
            number="03"
            title="Stabilna geometria"
            description="Szeroka platforma i 8mm drop dają pewność na każdej nawierzchni — od asfaltu, przez kostkę, po leśne ścieżki."
          />
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-[#d8d4cc] bg-[#f5f4f1] px-6 py-16 md:px-16 md:py-20">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 text-center md:grid-cols-3">
          <Stat value="4:12" label="Średni czas półmaratonu testerów" />
          <Stat value="94%" label="Testerów poleciłoby znajomym" />
          <Stat value="500" label="Par w limitowanej edycji" />
        </div>
      </section>

      {/* Quotes */}
      <section className="px-6 py-20 md:px-16 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <blockquote className="text-2xl font-light leading-relaxed italic text-[#333333] md:text-3xl">
            &ldquo;Po 35. kilometrze nadal czułem się świeżo. Żaden but tego
            wcześniej nie dał.&rdquo;
          </blockquote>
          <p className="mt-6 text-sm text-[#6b6b6b]">
            Marek K. · Maraton Warszawski 2025 · czas 3:48
          </p>
        </div>
      </section>

      {/* Email capture */}
      <section
        id="signup"
        className="bg-[#212121] px-6 py-20 text-white md:px-16 md:py-28"
      >
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] tracking-[0.4em] uppercase text-white/40">
            Bądź pierwszy
          </p>
          <h2 className="mt-4 text-3xl font-light tracking-tight md:text-4xl">
            Zapisz się na{" "}
            <em className="not-italic text-[#c4a87a]">premierę</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/60">
            Otrzymaj dostęp do przedsprzedaży, limitowany numer pary i 10%
            zniżki na pierwszy zakup.
          </p>

          {submitted ? (
            <div className="mt-10 border border-[#c4a87a]/30 bg-[#c4a87a]/10 px-6 py-8">
              <p className="text-lg text-[#c4a87a]">Dziękujemy!</p>
              <p className="mt-2 text-sm text-white/60">
                Wyślemy Ci informację o premierze na {email}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Twój adres e-mail"
                  className="h-14 flex-1 border border-white/20 bg-transparent px-5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#c4a87a] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-14 shrink-0 bg-[#c4a87a] px-8 text-xs font-medium tracking-[0.3em] uppercase text-[#212121] transition-opacity hover:opacity-90"
                >
                  Zapisz się
                </button>
              </div>
              {error && (
                <p className="mt-3 text-left text-sm text-red-400">{error}</p>
              )}
              <p className="mt-4 text-[11px] text-white/30">
                Bez spamu. Tylko informacje o premierze Stride Zero.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Specs */}
      <section className="px-6 py-16 md:px-16 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-[11px] tracking-[0.4em] uppercase text-[#6b6b6b]">
            Specyfikacja
          </h2>
          <div className="mt-8 divide-y divide-[#d8d4cc]">
            <SpecRow label="Waga" value="198 g (rozmiar 42)" />
            <SpecRow label="Drop" value="8 mm" />
            <SpecRow label="Podeszwa" value="CloudFoam™ EVA + karbonowa płytka" />
            <SpecRow label="Cholewka" value="Siatka z recyklingu, bezszwowa" />
            <SpecRow label="Podeszwa zewnętrzna" value="Continental™ Rubber" />
            <SpecRow label="Rozmiary" value="38–47" />
            <SpecRow label="Cena" value="1 899 zł" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#d8d4cc] px-6 py-16 text-center md:px-16">
        <h2 className="text-2xl font-light tracking-tight md:text-3xl">
          Twój najlepszy maraton zaczyna się{" "}
          <em className="not-italic text-[#8b6b4a]">tutaj.</em>
        </h2>
        <a
          href="#signup"
          className="mt-8 inline-block h-14 border border-[#212121] px-10 text-xs leading-[3.5rem] tracking-[0.3em] uppercase transition-colors hover:bg-[#212121] hover:text-white"
        >
          Dołącz do listy
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d8d4cc] px-6 py-10 md:px-16">
        <div className="flex flex-col items-center justify-between gap-4 text-xs tracking-wide text-[#6b6b6b] uppercase md:flex-row">
          <p>© 2026 FashionHero</p>
          <Link href="/" className="hover:text-[#212121]">
            Wróć do sklepu
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Feature({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-[11px] tracking-[0.3em] text-[#c4a87a]">{number}</p>
      <h3 className="mt-3 text-xl font-normal tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#6b6b6b]">
        {description}
      </p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-light tabular-nums text-[#212121] md:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-xs text-[#6b6b6b]">{label}</p>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between py-4">
      <p className="text-sm text-[#6b6b6b]">{label}</p>
      <p className="text-sm">{value}</p>
    </div>
  );
}
