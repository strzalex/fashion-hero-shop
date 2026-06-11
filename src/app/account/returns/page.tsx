"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth-provider";
import { useRescueOffers } from "@/components/rescue-offer-provider";
import { getReturnRequests } from "@/data/returns";
import { getProductById } from "@/data/products";
import { getSellerById } from "@/data/sellers";
import type { ReturnRequest } from "@/types/returns";

function ReturnStatusBadge({ status }: { status: ReturnRequest["status"] }) {
  const map = {
    pending: { label: "W trakcie", color: "text-amber-700 bg-amber-50 border-amber-200" },
    approved: { label: "Zatwierdzony", color: "text-blue-700 bg-blue-50 border-blue-200" },
    completed: { label: "Zakończony", color: "text-green-700 bg-green-50 border-green-200" },
  };
  const { label, color } = map[status];
  return (
    <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded border", color)}>{label}</span>
  );
}

function ReturnCard({ ret }: { ret: ReturnRequest }) {
  const { getOffer, openOffer, acceptOffer, ignoreOffer } = useRescueOffers();
  const offer = getOffer(ret.id);
  const seller = getSellerById(ret.sellerId);
  const replacementProduct = offer ? getProductById(offer.replacementProductId) : null;

  // Mark offer as opened on mount if there's a pending offer
  useEffect(() => {
    if (offer && !offer.openedAt) {
      openOffer(ret.id);
    }
  }, [ret.id, offer, openOffer]);

  return (
    <div className="border border-black/10 rounded-lg overflow-hidden">
      {/* Return header */}
      <div className="flex gap-4 p-4">
        <div className="relative w-14 h-14 rounded-md overflow-hidden bg-cream-dark shrink-0">
          <Image src={ret.productImage} alt={ret.productName} fill className="object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <p className="text-[13px] font-medium text-charcoal">{ret.productName}</p>
            <ReturnStatusBadge status={ret.status} />
          </div>
          <p className="text-[11px] text-warm-gray">{ret.productColor} · r. {ret.productSize}</p>
          <p className="text-[11px] text-warm-gray mt-0.5">
            Zamówienie: <span className="text-charcoal">{ret.orderId}</span>
            {seller && <span> · {seller.name}</span>}
          </p>
          <p className="text-[11px] text-warm-gray/80 mt-1 italic line-clamp-1">„{ret.returnReason}"</p>
        </div>
      </div>

      {/* Rescue offer section */}
      {offer && replacementProduct && offer.status !== "ignored" && (
        <div className={cn(
          "border-t mx-4 mb-4 pt-4",
          offer.status === "accepted" ? "border-green-200" : "border-amber-200"
        )}>
          {offer.status === "accepted" ? (
            <div className="flex items-center gap-2 mb-3">
              <span className="w-4 h-4 rounded-full bg-green-600 text-white flex items-center justify-center text-[10px]">✓</span>
              <p className="text-[12px] font-medium text-green-800">Oferta zamiennika przyjęta</p>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <p className="text-[12px] font-medium text-amber-700">
                {seller?.name} proponuje zamiennik
              </p>
            </div>
          )}

          <div className="flex gap-3 bg-cream-light border border-black/8 rounded-lg p-3">
            <div className="relative w-16 h-16 rounded-md overflow-hidden bg-cream-dark shrink-0">
              <Image
                src={replacementProduct.images[0] ?? replacementProduct.colors[0]?.image ?? ""}
                alt={replacementProduct.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-charcoal">{replacementProduct.name}</p>
              <p className="text-[12px] text-warm-gray">{replacementProduct.price} zł</p>
              {offer.message && (
                <p className="text-[11px] text-charcoal/70 mt-1 italic">„{offer.message}"</p>
              )}
            </div>
          </div>

          {offer.status === "pending" && (
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => acceptOffer(ret.id)}
                className="flex-1 py-2 rounded-md text-[12px] font-medium bg-charcoal text-white hover:bg-charcoal-light transition-colors"
              >
                Przyjmij ofertę
              </button>
              <button
                onClick={() => ignoreOffer(ret.id)}
                className="flex-1 py-2 rounded-md text-[12px] font-medium border border-black/15 text-charcoal hover:bg-cream-dark transition-colors"
              >
                Kontynuuj zwrot
              </button>
            </div>
          )}

          {offer.status === "accepted" && (
            <p className="text-[11px] text-warm-gray mt-2">
              Zwrot {ret.orderId} jest realizowany niezależnie.
            </p>
          )}
        </div>
      )}

      {offer?.status === "ignored" && (
        <div className="border-t border-black/8 mx-4 mb-4 pt-3">
          <p className="text-[11px] text-warm-gray italic">Oferta zamiennika odrzucona. Zwrot jest realizowany normalnie.</p>
        </div>
      )}
    </div>
  );
}

export default function AccountReturnsPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/account/login");
    }
  }, [user, router]);

  if (!user) return null;

  const returns = getReturnRequests();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      {/* Breadcrumb */}
      <nav className="text-[11px] text-warm-gray mb-8 tracking-wide">
        <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
        <span className="mx-1.5">/</span>
        <Link href="/account" className="hover:text-charcoal transition-colors">Konto</Link>
        <span className="mx-1.5">/</span>
        <span className="text-charcoal">Moje zwroty</span>
      </nav>

      <h1 className="text-2xl font-light text-charcoal mb-2">Moje zwroty</h1>
      <p className="text-[13px] text-warm-gray mb-8">
        Śledź status swoich zwrotów i odpowiadaj na oferty sprzedawców.
      </p>

      {returns.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[15px] text-charcoal mb-1">Brak zwrotów</p>
          <p className="text-[13px] text-warm-gray">Nie masz żadnych aktywnych wniosków o zwrot.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {returns.map((ret) => (
            <ReturnCard key={ret.id} ret={ret} />
          ))}
        </div>
      )}

      <div className="mt-10 pt-6 border-t border-black/10 text-center">
        <Link href="/account" className="text-[12px] text-warm-gray underline hover:text-charcoal transition-colors">
          Wróć do konta
        </Link>
      </div>
    </div>
  );
}
