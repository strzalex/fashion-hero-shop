"use client";

import Link from "next/link";

const stats = [
  { label: "Przychód (30 dni)", value: "12 480 zł", delta: "+8%", up: true },
  { label: "Zamówienia", value: "94", delta: "+12%", up: true },
  { label: "Wyświetlenia", value: "3 210", delta: "-3%", up: false },
  { label: "Konwersja", value: "2,9%", delta: "+0,4 pp", up: true },
];

const recentOrders = [
  { id: "SF-10091", product: "Air Mesh Runner", date: "28 lip 2026", status: "Wysłane", amount: 320 },
  { id: "SF-10088", product: "Wool Trainer", date: "26 lip 2026", status: "Dostarczone", amount: 480 },
  { id: "SF-10085", product: "Urban Hoodie", date: "24 lip 2026", status: "Dostarczone", amount: 260 },
  { id: "SF-10081", product: "Air Mesh Runner", date: "21 lip 2026", status: "Zwrot", amount: 320 },
];

const statusColor: Record<string, string> = {
  Wysłane: "text-blue-700 bg-blue-50",
  Dostarczone: "text-green-700 bg-green-50",
  Zwrot: "text-red-700 bg-red-50",
};

export default function SellerDashboard() {
  return (
    <div className="space-y-4">
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="text-[10.5px] uppercase tracking-[.06em] text-warm-gray font-semibold">{s.label}</div>
            <div className="text-[22px] font-bold mt-1 text-charcoal tabular-nums">{s.value}</div>
            <div className={`text-[12px] font-semibold mt-0.5 ${s.up ? "text-green-700" : "text-red-600"}`}>
              {s.delta} vs poprzedni miesiąc
            </div>
          </div>
        ))}
      </div>

      {/* Visibility nudge */}
      <div className="bg-[#fdecec] border border-[#f5cccc] rounded-2xl p-4 flex gap-3 items-start">
        <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
        <div>
          <p className="text-[13px] font-semibold text-red-800 m-0">Twoja pozycja: #47 z 180 w kategorii Buty</p>
          <p className="text-[12.5px] text-red-700 mt-0.5 m-0">
            2 czynniki obniżają Twoją widoczność.{" "}
            <Link href="/seller/visibility" className="underline font-semibold">
              Zobacz co poprawić →
            </Link>
          </p>
        </div>
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-black/8 flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-charcoal m-0 uppercase tracking-wide">Ostatnie zamówienia</h2>
          <Link href="/seller/orders" className="text-[12px] text-warm-gray underline hover:text-charcoal">
            Wszystkie →
          </Link>
        </div>
        <div className="divide-y divide-black/5">
          {recentOrders.map((o) => (
            <div key={o.id} className="px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-charcoal m-0">{o.id}</p>
                <p className="text-[12px] text-warm-gray m-0">{o.product} · {o.date}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${statusColor[o.status]}`}>
                  {o.status}
                </span>
                <span className="text-[13px] font-semibold text-charcoal tabular-nums">{o.amount} zł</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
