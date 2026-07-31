"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";

const tabs = [
  { label: "Pulpit", href: "/seller" },
  { label: "Produkty", href: "/seller/products" },
  { label: "Zamówienia", href: "/seller/orders" },
  { label: "Widoczność", href: "/seller/visibility", badge: 2 },
];

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) router.push("/account/login");
  }, [user, router]);

  if (!user) return null;

  const firstName = user.firstName || user.email.split("@")[0];

  return (
    <div className="min-h-screen bg-[#f6f6f4]">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-white/92 backdrop-blur-sm border-b border-black/8">
        <div className="max-w-[720px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-[14px] text-charcoal">
            <div className="w-[26px] h-[26px] rounded-[7px] bg-charcoal text-white text-[11px] font-bold grid place-items-center tracking-wide">
              FH
            </div>
            Panel sprzedawcy
          </div>
          <span className="text-[12px] text-warm-gray">{firstName} · Streetwear</span>
        </div>

        {/* Welcome */}
        <div className="border-t border-black/8 bg-[#fafaf7]">
          <div className="max-w-[720px] mx-auto px-4 py-3">
            <p className="text-[14px] text-charcoal m-0">
              Cześć, <strong>{firstName}</strong> 👋
            </p>
            <p className="text-[12.5px] text-warm-gray mt-1 m-0 leading-relaxed">
              Zarządzaj swoim sklepem, produktami i śledź swoją widoczność w kategorii.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <nav className="max-w-[720px] mx-auto px-2 overflow-x-auto">
          <ul className="flex gap-1 list-none m-0 p-0">
            {tabs.map((tab) => {
              const isActive = pathname === tab.href;
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-3 text-[14px] border-b-2 whitespace-nowrap transition-colors no-underline ${
                      isActive
                        ? "text-charcoal border-charcoal font-semibold"
                        : "text-warm-gray border-transparent hover:text-charcoal"
                    }`}
                  >
                    {tab.label}
                    {tab.badge && (
                      <span className="bg-red-500 text-white text-[11px] font-bold rounded-full min-w-[18px] h-[18px] px-1.5 inline-grid place-items-center">
                        {tab.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <main className="max-w-[720px] mx-auto px-4 py-4">{children}</main>
    </div>
  );
}
