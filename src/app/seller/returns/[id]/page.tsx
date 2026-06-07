"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useActiveSeller } from "@/components/seller-provider";
import { useRescueOffers } from "@/components/rescue-offer-provider";
import { getReturnById, isWindowActive } from "@/data/returns";
import { getProductsBySeller, getProductById } from "@/data/products";
import { useCountdown } from "@/hooks/use-countdown";
import type { Product } from "@/types";

function CountdownDisplay({ submittedAt }: { submittedAt: string }) {
  const { hours, minutes, seconds, expired } = useCountdown(submittedAt);

  if (expired) {
    return (
      <div className="flex items-center gap-2 text-warm-gray">
        <span className="text-[13px]">Okno 24h minęło</span>
      </div>
    );
  }

  const urgent = hours < 3;
  return (
    <div className={cn("flex items-center gap-2", urgent ? "text-red-600" : "text-amber-600")}>
      <span className={cn("w-2 h-2 rounded-full animate-pulse", urgent ? "bg-red-500" : "bg-amber-500")} />
      <span className="text-[13px] font-medium tabular-nums">
        {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")} pozostało na wysłanie oferty
      </span>
    </div>
  );
}

function ProductGrid({
  products,
  selectedId,
  onSelect,
  excludeId,
}: {
  products: Product[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  excludeId: string;
}) {
  const available = products.filter((p) => p.id !== excludeId);

  if (available.length === 0) {
    return (
      <p className="text-[13px] text-warm-gray py-4">
        Brak innych produktów w Twoim katalogu. Dodaj produkty, aby móc proponować zamienniki.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {available.map((p) => {
        const img = p.images[0] ?? p.colors[0]?.image;
        const selected = selectedId === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={cn(
              "relative text-left rounded-lg border-2 overflow-hidden transition-all",
              selected
                ? "border-charcoal ring-2 ring-charcoal/20"
                : "border-black/10 hover:border-black/25"
            )}
          >
            <div className="relative aspect-square bg-cream-dark">
              {img && <Image src={img} alt={p.name} fill className="object-cover" />}
              {selected && (
                <div className="absolute inset-0 bg-charcoal/20 flex items-center justify-center">
                  <span className="w-7 h-7 rounded-full bg-charcoal text-white flex items-center justify-center text-[14px]">
                    ✓
                  </span>
                </div>
              )}
            </div>
            <div className="p-2">
              <p className="text-[11px] font-medium text-charcoal leading-tight line-clamp-2">{p.name}</p>
              <p className="text-[11px] text-warm-gray mt-0.5">{p.price} zł</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default function ReturnDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { activeSeller } = useActiveSeller();
  const { getOffer, sendOffer } = useRescueOffers();

  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const ret = getReturnById(id);
  const offer = getOffer(id);

  if (!activeSeller) return null;

  if (!ret) {
    return (
      <div className="text-center py-20">
        <p className="text-[15px] text-charcoal mb-2">Nie znaleziono zgłoszenia zwrotu.</p>
        <Link href="/seller/returns" className="text-[13px] text-warm-gray underline">
          Wróć do listy
        </Link>
      </div>
    );
  }

  if (ret.sellerId !== activeSeller.id) {
    return (
      <div className="text-center py-20">
        <p className="text-[15px] text-charcoal mb-2">To zgłoszenie nie należy do Twojego sklepu.</p>
        <Link href="/seller/returns" className="text-[13px] text-warm-gray underline">
          Wróć do listy
        </Link>
      </div>
    );
  }

  const windowActive = isWindowActive(ret.submittedAt);
  const sellerProducts = getProductsBySeller(activeSeller.slug);

  const handleSend = () => {
    if (!selectedProductId || offer) return;
    sendOffer(ret.id, activeSeller.id, selectedProductId, message.trim());
    setSubmitted(true);
  };

  const selectedProduct = selectedProductId ? getProductById(selectedProductId) : null;

  // Sent offer view
  if (offer || submitted) {
    const replacementProduct = getProductById(offer?.replacementProductId ?? "");
    return (
      <div>
        <Link href="/seller/returns" className="text-[11px] text-warm-gray hover:text-charcoal transition-colors mb-6 inline-block">
          ← Wróć do listy zwrotów
        </Link>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          {/* Return summary */}
          <div>
            <div className="border border-black/10 rounded-lg p-5 mb-6">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.8px] text-warm-gray mb-3">Zgłoszenie zwrotu</h2>
              <div className="flex gap-4">
                <div className="relative w-14 h-14 rounded-md overflow-hidden bg-cream-dark shrink-0">
                  <Image src={ret.productImage} alt={ret.productName} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-charcoal">{ret.productName}</p>
                  <p className="text-[12px] text-warm-gray">{ret.productColor} · r. {ret.productSize}</p>
                  <p className="text-[12px] text-warm-gray mt-1">Kupujący: <span className="text-charcoal">{ret.buyerName}</span> · {ret.orderId}</p>
                  <p className="text-[12px] text-warm-gray mt-1 italic">„{ret.returnReason}"</p>
                </div>
              </div>
            </div>

            {/* Offer status */}
            <div className="border border-green-200 bg-green-50 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-5 rounded-full bg-green-600 text-white flex items-center justify-center text-[11px]">✓</span>
                <h2 className="text-[13px] font-medium text-green-800">Oferta wysłana</h2>
              </div>

              {replacementProduct && (
                <div className="flex gap-3 mb-4">
                  <div className="relative w-12 h-12 rounded overflow-hidden bg-cream-dark shrink-0">
                    <Image src={replacementProduct.images[0] ?? replacementProduct.colors[0]?.image ?? ""} alt={replacementProduct.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-charcoal">{replacementProduct.name}</p>
                    <p className="text-[12px] text-warm-gray">{replacementProduct.price} zł</p>
                  </div>
                </div>
              )}

              {offer?.message && (
                <div className="bg-white border border-green-200 rounded p-3 mb-4">
                  <p className="text-[12px] text-warm-gray italic">„{offer.message}"</p>
                </div>
              )}

              <div className="space-y-1 text-[11px] text-warm-gray">
                <p>Wysłana: <span className="text-charcoal">{new Date(offer!.sentAt).toLocaleString("pl-PL")}</span></p>
                {offer?.openedAt && (
                  <p>Otwarta: <span className="text-charcoal">{new Date(offer.openedAt).toLocaleString("pl-PL")}</span></p>
                )}
                {offer?.convertedAt && (
                  <p>Przyjęta: <span className="text-green-700 font-medium">{new Date(offer.convertedAt).toLocaleString("pl-PL")}</span></p>
                )}
                <p className="mt-2">
                  Status:{" "}
                  <span className={cn(
                    "font-medium",
                    offer?.status === "accepted" ? "text-green-700" :
                    offer?.status === "ignored" ? "text-warm-gray" : "text-blue-700"
                  )}>
                    {offer?.status === "accepted" ? "Przyjęta przez kupującego ✓" :
                     offer?.status === "ignored" ? "Zignorowana" : "Oczekuje na decyzję"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: info */}
          <div className="text-[12px] text-warm-gray space-y-3 bg-cream-light border border-black/8 rounded-lg p-5 h-fit">
            <p className="font-medium text-charcoal text-[13px]">Co dzieje się dalej?</p>
            <p>Kupujący zobaczy Twoją ofertę w wątku swojego zwrotu i może ją przyjąć lub zignorować.</p>
            <p>Proces zwrotu biegnie niezależnie — kupujący odzyska pieniądze niezależnie od decyzji.</p>
            <p>Zostaniesz powiadomiony, gdy kupujący podejmie decyzję.</p>
          </div>
        </div>
      </div>
    );
  }

  // Offer creation form
  return (
    <div>
      <Link href="/seller/returns" className="text-[11px] text-warm-gray hover:text-charcoal transition-colors mb-6 inline-block">
        ← Wróć do listy zwrotów
      </Link>

      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-light text-charcoal mb-1">Zaproponuj zamiennik</h1>
          <p className="text-[13px] text-warm-gray">Wybierz produkt ze swojego katalogu i opcjonalnie dodaj wiadomość.</p>
        </div>
        <CountdownDisplay submittedAt={ret.submittedAt} />
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        {/* Main form */}
        <div>
          {/* Return summary */}
          <div className="border border-black/10 rounded-lg p-4 mb-6 bg-cream-light">
            <p className="text-[10px] font-medium uppercase tracking-[0.8px] text-warm-gray mb-2">Zwracany produkt</p>
            <div className="flex gap-3">
              <div className="relative w-12 h-12 rounded-md overflow-hidden bg-cream-dark shrink-0">
                <Image src={ret.productImage} alt={ret.productName} fill className="object-cover" />
              </div>
              <div>
                <p className="text-[13px] font-medium text-charcoal">{ret.productName}</p>
                <p className="text-[11px] text-warm-gray">{ret.productColor} · r. {ret.productSize}</p>
                <p className="text-[11px] text-warm-gray mt-0.5">
                  {ret.buyerName} · {ret.orderId}
                </p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-black/8">
              <p className="text-[11px] text-warm-gray italic">„{ret.returnReason}"</p>
            </div>
          </div>

          {/* Product selector */}
          <div className="mb-6">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.8px] text-charcoal mb-3">
              Wybierz zamiennik z katalogu
            </h2>
            {windowActive ? (
              <ProductGrid
                products={sellerProducts}
                selectedId={selectedProductId}
                onSelect={setSelectedProductId}
                excludeId={ret.productId}
              />
            ) : (
              <p className="text-[13px] text-warm-gray py-4">
                Okno 24h minęło — nie można już wysłać oferty dla tego zgłoszenia.
              </p>
            )}
          </div>

          {/* Message */}
          {windowActive && (
            <div className="mb-6">
              <label className="block text-[12px] font-medium uppercase tracking-[0.8px] text-charcoal mb-2">
                Wiadomość do kupującego{" "}
                <span className="normal-case font-normal text-warm-gray tracking-normal">(opcjonalnie)</span>
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={280}
                rows={3}
                placeholder='np. "Ten fason jest bardziej miękki — myślę, że Ci bardziej odpowie."'
                className="w-full border border-black/15 rounded-md px-3 py-2.5 text-[13px] text-charcoal placeholder:text-warm-gray/60 resize-none focus:outline-none focus:border-charcoal transition-colors"
              />
              <p className="text-[10px] text-warm-gray mt-1 text-right">{message.length}/280</p>
            </div>
          )}

          {/* Send button */}
          {windowActive && (
            <button
              onClick={handleSend}
              disabled={!selectedProductId}
              className={cn(
                "w-full py-3 rounded-md text-[13px] font-medium tracking-wide transition-all",
                selectedProductId
                  ? "bg-charcoal text-white hover:bg-charcoal-light"
                  : "bg-black/10 text-warm-gray cursor-not-allowed"
              )}
            >
              {selectedProductId ? "Wyślij ofertę kupującemu" : "Wybierz produkt, aby kontynuować"}
            </button>
          )}

          {!windowActive && (
            <div className="border border-black/10 rounded-md px-4 py-3 bg-cream-light text-center">
              <p className="text-[13px] text-warm-gray font-medium">Okno 24h minęło.</p>
              <p className="text-[12px] text-warm-gray mt-0.5">Nie możesz już wysłać oferty dla tego zgłoszenia.</p>
            </div>
          )}
        </div>

        {/* Right: preview */}
        <div>
          <div className="border border-black/10 rounded-lg p-4 sticky top-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.8px] text-warm-gray mb-3">Podgląd oferty</p>
            {selectedProduct ? (
              <div>
                <div className="relative aspect-square rounded-md overflow-hidden bg-cream-dark mb-3">
                  <Image
                    src={selectedProduct.images[0] ?? selectedProduct.colors[0]?.image ?? ""}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-[14px] font-medium text-charcoal">{selectedProduct.name}</p>
                <p className="text-[13px] text-warm-gray mb-2">{selectedProduct.price} zł</p>
                {message && (
                  <div className="bg-cream-light border border-black/8 rounded p-3">
                    <p className="text-[12px] text-charcoal italic">„{message}"</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-square rounded-md bg-cream-dark flex items-center justify-center">
                <p className="text-[12px] text-warm-gray text-center px-4">
                  Wybierz produkt z katalogu, aby zobaczyć podgląd
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
