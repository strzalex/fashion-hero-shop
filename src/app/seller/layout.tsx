"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { sellers } from "@/data/sellers";
import { SellerProvider, useActiveSeller } from "@/components/seller-provider";

function SellerPanelInner({ children }: { children: React.ReactNode }) {
  const { activeSeller, setActiveSeller } = useActiveSeller();
  const pathname = usePathname();

  const navItems = [
    { label: "Przegląd", href: "/seller" },
    { label: "Zwroty do odzyskania", href: "/seller/returns" },
  ];

  return (
    <div className="min-h-[calc(100vh-7rem)]">
      {/* Seller panel top bar */}
      <div className="bg-charcoal text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 h-11 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[10px] font-medium uppercase tracking-[1.2px] text-white/50 shrink-0">
              Panel sprzedawcy
            </span>
            {activeSeller && (
              <>
                <span className="text-white/30">/</span>
                <span className="text-[13px] font-medium truncate">{activeSeller.name}</span>
              </>
            )}
          </div>
          <select
            className="text-[11px] bg-charcoal text-white/80 border border-white/20 rounded px-2 py-1 outline-none cursor-pointer shrink-0"
            value={activeSeller?.id ?? ""}
            onChange={(e) => {
              const s = sellers.find((s) => s.id === e.target.value);
              if (s) setActiveSeller(s);
            }}
          >
            <option value="" disabled>
              Wybierz sklep…
            </option>
            {sellers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="border-b border-black/10 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <nav className="flex gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-3 text-[12px] font-medium border-b-2 transition-colors",
                  (item.href === "/seller" ? pathname === "/seller" : pathname.startsWith(item.href))
                    ? "border-charcoal text-charcoal"
                    : "border-transparent text-warm-gray hover:text-charcoal"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Page content */}
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8">
        {!activeSeller ? (
          <div className="text-center py-24">
            <div className="w-12 h-12 rounded-full bg-cream-dark flex items-center justify-center mx-auto mb-4">
              <span className="text-xl">🏪</span>
            </div>
            <p className="text-[15px] font-medium text-charcoal mb-1">Wybierz swój sklep</p>
            <p className="text-[13px] text-warm-gray">
              Użyj listy w prawym górnym rogu, aby wybrać sklep i wejść do panelu.
            </p>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <SellerProvider>
      <SellerPanelInner>{children}</SellerPanelInner>
    </SellerProvider>
  );
}
