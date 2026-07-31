"use client";

import { useState } from "react";

const orders = [
  { id: "SF-10091", product: "Air Mesh Runner", buyer: "Anna K.", date: "28 lip 2026", status: "Wysłane", amount: 320 },
  { id: "SF-10088", product: "Wool Trainer", buyer: "Marek W.", date: "26 lip 2026", status: "Dostarczone", amount: 480 },
  { id: "SF-10085", product: "Urban Hoodie", buyer: "Joanna P.", date: "24 lip 2026", status: "Dostarczone", amount: 260 },
  { id: "SF-10081", product: "Air Mesh Runner", buyer: "Tomasz B.", date: "21 lip 2026", status: "Zwrot", amount: 320 },
  { id: "SF-10077", product: "Classic Tee", buyer: "Ewa S.", date: "18 lip 2026", status: "Dostarczone", amount: 149 },
  { id: "SF-10073", product: "Urban Hoodie", buyer: "Kamil R.", date: "15 lip 2026", status: "Dostarczone", amount: 260 },
];

const statusStyle: Record<string, string> = {
  Wysłane: "text-blue-700 bg-blue-50",
  Dostarczone: "text-green-700 bg-green-50",
  Zwrot: "text-red-700 bg-red-50",
  Nowe: "text-orange-700 bg-orange-50",
};

const filters = ["Wszystkie", "Nowe", "Wysłane", "Dostarczone", "Zwrot"];

export default function SellerOrdersPage() {
  const [activeFilter, setActiveFilter] = useState("Wszystkie");

  const filtered = orders.filter(
    (o) => activeFilter === "Wszystkie" || o.status === activeFilter
  );

  return (
    <div className="space-y-4">
      {/* Filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`whitespace-nowrap text-[12px] font-semibold px-3 py-1.5 rounded-full border transition-colors ${
              activeFilter === f
                ? "bg-charcoal text-white border-charcoal"
                : "bg-white text-warm-gray border-black/10 hover:border-charcoal hover:text-charcoal"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Orders list */}
      <div className="space-y-2">
        {filtered.map((o) => (
          <div key={o.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-charcoal m-0">{o.id}</p>
              <p className="text-[12px] text-warm-gray m-0 mt-0.5">{o.product} · {o.buyer} · {o.date}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${statusStyle[o.status]}`}>
                {o.status}
              </span>
              <span className="text-[13px] font-semibold text-charcoal tabular-nums">{o.amount} zł</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-warm-gray text-[13px]">Brak zamówień w tej kategorii.</div>
      )}

      {/* Return rate note */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <p className="text-[12px] font-semibold uppercase tracking-wide text-charcoal m-0 mb-2">Wskaźnik zwrotów (30 dni)</p>
        <div className="flex items-end gap-2">
          <span className="text-[28px] font-bold text-charcoal">11%</span>
          <span className="text-[12px] text-warm-gray pb-1">mediana top 20% = 9%</span>
        </div>
        <div className="mt-2 h-2 bg-[#eeece6] rounded-full overflow-hidden">
          <div className="h-full bg-charcoal rounded-full" style={{ width: "11%" }} />
        </div>
      </div>
    </div>
  );
}
