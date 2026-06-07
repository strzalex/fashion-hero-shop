"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useActiveSeller } from "@/components/seller-provider";
import { useRescueOffers } from "@/components/rescue-offer-provider";
import { getReturnsBySellerId, isWindowActive, RESCUE_WINDOW_HOURS } from "@/data/returns";
import { useCountdown } from "@/hooks/use-countdown";
import type { ReturnRequest } from "@/types/returns";

function CountdownBadge({ submittedAt }: { submittedAt: string }) {
  const { hours, minutes, seconds, expired } = useCountdown(submittedAt);

  if (expired) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-warm-gray">
        <span className="w-1.5 h-1.5 rounded-full bg-warm-gray/40" />
        Okno minęło
      </span>
    );
  }

  const urgent = hours < 3;
  return (
    <span className={cn("inline-flex items-center gap-1 text-[11px] font-medium tabular-nums", urgent ? "text-red-600" : "text-amber-600")}>
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", urgent ? "bg-red-500" : "bg-amber-500")} />
      {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")} pozostało
    </span>
  );
}

function ReturnCard({ ret }: { ret: ReturnRequest }) {
  const { getOffer } = useRescueOffers();
  const offer = getOffer(ret.id);
  const active = isWindowActive(ret.submittedAt);

  let statusLabel: string;
  let statusColor: string;

  if (offer) {
    if (offer.status === "accepted") {
      statusLabel = "Oferta przyjęta ✓";
      statusColor = "text-green-700 bg-green-50 border-green-200";
    } else if (offer.status === "ignored") {
      statusLabel = "Oferta zignorowana";
      statusColor = "text-warm-gray bg-cream border-black/10";
    } else {
      statusLabel = offer.openedAt ? "Oferta otwarta" : "Oferta wysłana";
      statusColor = "text-blue-700 bg-blue-50 border-blue-200";
    }
  } else if (!active) {
    statusLabel = "Okno 24h minęło";
    statusColor = "text-warm-gray bg-cream border-black/10";
  } else {
    statusLabel = "Brak oferty";
    statusColor = "text-charcoal bg-white border-black/15";
  }

  const canAct = active && !offer;

  return (
    <div className={cn(
      "border rounded-lg overflow-hidden transition-shadow",
      canAct ? "border-black/15 hover:shadow-md" : "border-black/8"
    )}>
      <div className="flex gap-4 p-4">
        {/* Product image */}
        <div className="relative w-16 h-16 rounded-md overflow-hidden bg-cream-dark shrink-0">
          <Image src={ret.productImage} alt={ret.productName} fill className="object-cover" />
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <p className="text-[13px] font-medium text-charcoal leading-tight">{ret.productName}</p>
              <p className="text-[11px] text-warm-gray">{ret.productColor} · r. {ret.productSize}</p>
            </div>
            <span className={cn("shrink-0 text-[10px] font-medium px-2 py-0.5 rounded border", statusColor)}>
              {statusLabel}
            </span>
          </div>

          <p className="text-[11px] text-warm-gray mb-2 line-clamp-1">
            <span className="text-charcoal/60">Powód: </span>{ret.returnReason}
          </p>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-warm-gray">
                <span className="font-medium text-charcoal">{ret.buyerName}</span> · {ret.orderId}
              </span>
            </div>
            <CountdownBadge submittedAt={ret.submittedAt} />
          </div>
        </div>
      </div>

      {/* Footer action */}
      <div className="px-4 py-2.5 border-t border-black/5 bg-cream-light flex items-center justify-between">
        <span className="text-[11px] text-warm-gray">
          Okno oferty: {RESCUE_WINDOW_HOURS}h od zgłoszenia
        </span>
        {canAct ? (
          <Link
            href={`/seller/returns/${ret.id}`}
            className="text-[11px] font-medium text-charcoal underline underline-offset-2 hover:text-warm-gray transition-colors"
          >
            Zaproponuj zamiennik →
          </Link>
        ) : offer ? (
          <Link
            href={`/seller/returns/${ret.id}`}
            className="text-[11px] text-warm-gray hover:text-charcoal transition-colors"
          >
            Zobacz szczegóły →
          </Link>
        ) : (
          <span className="text-[11px] text-warm-gray/60 cursor-not-allowed">
            Okno 24h minęło
          </span>
        )}
      </div>
    </div>
  );
}

export default function SellerReturnsPage() {
  const { activeSeller } = useActiveSeller();

  if (!activeSeller) return null;

  const returns = getReturnsBySellerId(activeSeller.id);
  const active = returns.filter((r) => isWindowActive(r.submittedAt));
  const expired = returns.filter((r) => !isWindowActive(r.submittedAt));

  if (returns.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-[15px] font-medium text-charcoal mb-1">Brak zwrotów</p>
        <p className="text-[13px] text-warm-gray">
          Żaden kupujący nie złożył jeszcze wniosku o zwrot w Twoim sklepie.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-light text-charcoal mb-1">Zwroty do odzyskania</h1>
        <p className="text-[13px] text-warm-gray">
          Masz <strong className="text-charcoal">{active.length}</strong> aktywnych zgłoszeń
          {active.length > 0 && " — okno 24h jest otwarte."} Zaproponuj zamiennik, zanim kupujący odejdzie.
        </p>
      </div>

      {active.length > 0 && (
        <section className="mb-8">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.8px] text-charcoal mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Aktywne okno oferty ({active.length})
          </h2>
          <div className="space-y-3">
            {active.map((r) => (
              <ReturnCard key={r.id} ret={r} />
            ))}
          </div>
        </section>
      )}

      {expired.length > 0 && (
        <section>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.8px] text-warm-gray mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-warm-gray/40" />
            Zakończone / wygasłe ({expired.length})
          </h2>
          <div className="space-y-3 opacity-60">
            {expired.map((r) => (
              <ReturnCard key={r.id} ret={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
