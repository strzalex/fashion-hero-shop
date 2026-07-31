"use client";

import { useState } from "react";

const checklistItems = [
  {
    id: "opis",
    text: "Uzupełnij",
    bold: "opisy produktów",
    suffix: "— dodaj wymiary i skład",
    meta: "~10 min / produkt · wpływa na: Kompletność opisu",
    dot: "red" as const,
    href: "/seller/products",
    btnLabel: "Otwórz produkty →",
  },
  {
    id: "cena",
    text: "Porównaj",
    bold: "ceny",
    suffix: "z benchmarkiem kategorii Buty",
    meta: "~15 min · wpływa na: Cena vs benchmark",
    dot: "yellow" as const,
    href: "/seller/products",
    btnLabel: "Otwórz cennik →",
  },
  {
    id: "zwroty",
    text: "Przejrzyj",
    bold: "powody zwrotów",
    suffix: "z ostatnich 30 dni",
    meta: "~5 min · wpływa na: Wskaźnik zwrotów",
    dot: "green" as const,
    href: "/seller/orders",
    btnLabel: "Raport zwrotów →",
  },
  {
    id: "recenzje",
    text: "Wyślij",
    bold: "prośby o recenzje",
    suffix: "do ostatnich kupujących",
    meta: "~2 min · wpływa na: Liczba recenzji",
    dot: "red" as const,
    href: "/seller/orders",
    btnLabel: "Wyślij prośby →",
  },
];

const dotColors = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
};

const factors = [
  {
    status: "red" as const,
    title: "Kompletność opisu",
    chip: "Wymaga uwagi",
    chipColor: "red" as const,
    values: [
      { k: "Twój wynik", v: "180 znaków" },
      { k: "Mediana top 20%", v: "420 znaków" },
    ],
    explain:
      "Kupujący częściej zwracają produkty, gdy opis nie zawiera wymiarów i składu materiału. Krótkie opisy obniżają też pozycję w wyszukiwarce kategorii.",
    action: "Twoje opisy mają średnio 180 znaków. Top sprzedawcy piszą 420. Dodaj wymiary i skład materiału.",
  },
  {
    status: "yellow" as const,
    title: "Cena vs benchmark kategorii",
    chip: "Można poprawić",
    chipColor: "yellow" as const,
    values: [
      { k: "Twój wynik", v: "+5% powyżej mediany" },
      { k: "Mediana top 20%", v: "−2% poniżej mediany" },
    ],
    explain:
      "Twoje ceny są nieco wyższe niż mediana top 20% w kategorii Buty. To nie blokuje sprzedaży, ale obniża konwersję na listingu.",
    action: null,
  },
  {
    status: "green" as const,
    title: "Wskaźnik zwrotów",
    chip: "Wszystko ok",
    chipColor: "green" as const,
    values: [
      { k: "Twój wynik", v: "11%" },
      { k: "Mediana top 20%", v: "9%" },
    ],
    explain:
      "Twój wskaźnik zwrotów jest blisko mediany top sprzedawców. Pilnuj tego — to jeden z najsilniejszych pozytywnych sygnałów dla rankingu.",
    action: null,
  },
  {
    status: "red" as const,
    title: "Liczba recenzji na produkt",
    chip: "Wymaga uwagi",
    chipColor: "red" as const,
    values: [
      { k: "Twój wynik", v: "1,8 średnio" },
      { k: "Mediana top 20%", v: "4,1 średnio" },
    ],
    explain: "Mała liczba recenzji obniża zaufanie kupujących i pozycję w wyszukiwarce kategorii.",
    action: "Masz średnio 1,8 recenzji na produkt. Top sprzedawcy mają 4,1. Poproś kupujących o recenzję po dostawie.",
  },
];

const statusDot = {
  red: "bg-red-500 shadow-[0_0_0_4px_rgba(217,48,48,.15)]",
  yellow: "bg-yellow-500 shadow-[0_0_0_4px_rgba(224,160,0,.15)]",
  green: "bg-green-500 shadow-[0_0_0_4px_rgba(46,156,82,.15)]",
};

const chipStyle = {
  red: "bg-[#fdecec] text-[#9a1d1d] border border-[#f5cccc]",
  yellow: "bg-[#fdf4dc] text-[#6b4e00] border border-[#ecd99a]",
  green: "bg-[#e6f4ea] text-[#1e5a32] border border-[#b9dec6]",
};

export default function VisibilityPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const doneCount = Object.values(checked).filter(Boolean).length;

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-4">
      {/* 7-day checklist */}
      <div className="bg-[#fffdf5] border border-black/8 rounded-2xl p-4">
        <div className="flex justify-between items-baseline mb-3">
          <p className="text-[13px] font-bold text-charcoal m-0 before:content-['✓_'] before:text-green-600">
            Co mogę zrobić w 7 dni
          </p>
          <span className="text-[11px] text-warm-gray tabular-nums">
            {doneCount}/{checklistItems.length} ukończone
          </span>
        </div>
        <ul className="space-y-2 list-none m-0 p-0">
          {checklistItems.map((item) => (
            <li
              key={item.id}
              className={`grid grid-cols-[auto_1fr_auto] gap-2.5 items-center bg-white border border-black/8 rounded-xl px-3 py-2.5 transition-opacity ${
                checked[item.id] ? "opacity-60" : ""
              }`}
            >
              <label className="relative inline-flex cursor-pointer">
                <input
                  type="checkbox"
                  className="absolute opacity-0 inset-0 cursor-pointer"
                  checked={!!checked[item.id]}
                  onChange={() => toggle(item.id)}
                  aria-label={`${item.text} ${item.bold} ${item.suffix}`}
                />
                <span
                  className={`w-5 h-5 rounded-md border-[1.5px] inline-block transition-all ${
                    checked[item.id]
                      ? "bg-charcoal border-charcoal"
                      : "bg-white border-[#c9c7bf]"
                  }`}
                  style={
                    checked[item.id]
                      ? {
                          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' d='M3.5 8.5l3 3 6-6'/></svg>")`,
                          backgroundSize: "14px 14px",
                          backgroundPosition: "center",
                          backgroundRepeat: "no-repeat",
                        }
                      : {}
                  }
                />
              </label>
              <div className="min-w-0">
                <p className={`text-[13px] m-0 flex items-center gap-1.5 leading-snug ${checked[item.id] ? "line-through text-warm-gray" : "text-charcoal"}`}>
                  <span className={`w-[7px] h-[7px] rounded-full flex-shrink-0 ${dotColors[item.dot]}`} />
                  {item.text} <strong className="font-semibold">{item.bold}</strong> {item.suffix}
                </p>
                <p className="text-[11px] text-warm-gray m-0 mt-0.5">{item.meta}</p>
              </div>
              <a
                href={item.href}
                className="text-[12px] font-semibold text-charcoal bg-[#f3f2ee] border border-black/8 rounded-lg px-2.5 py-1.5 whitespace-nowrap hover:bg-[#e9e7e0] transition-colors no-underline"
              >
                {item.btnLabel}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Position hero card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="text-[11px] uppercase tracking-[.08em] text-warm-gray font-semibold">
          Twoja pozycja w kategorii
        </div>
        <div className="mt-1.5 text-[32px] sm:text-[40px] font-bold tracking-tight text-charcoal">
          #47 <span className="text-warm-gray font-medium text-[18px]">z 180</span>
        </div>
        <div className="text-[13px] text-warm-gray">
          w kategorii <strong className="text-charcoal font-semibold">Buty</strong> · jesteś w top 26%
        </div>

        {/* Scale bar */}
        <div className="mt-3.5">
          <div className="relative h-2 bg-[#eeece6] rounded-full overflow-visible">
            <div className="absolute left-0 top-0 bottom-0 bg-charcoal rounded-full" style={{ width: "26%" }} />
            <div className="absolute top-[-3px] bottom-[-3px] w-[2px] bg-green-500" style={{ left: "20%" }} title="Próg top 20%" />
          </div>
          <div className="flex justify-between text-[11px] text-warm-gray mt-1.5">
            <span>#1</span>
            <span className="text-green-700 font-semibold">Próg top 20%</span>
            <span>#180</span>
          </div>
        </div>

        {/* Alert */}
        <div className="mt-3.5 flex gap-2.5 items-start bg-[#fdecec] rounded-xl p-3">
          <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
          <p className="text-[13px] text-[#9a1d1d] m-0">
            <strong>2 czynniki</strong> najbardziej obniżają teraz Twoją pozycję. Zacznij od nich — przy każdym znajdziesz konkretną akcję.
          </p>
        </div>
      </div>

      {/* Ranking factors */}
      <div>
        <div className="flex justify-between items-baseline mb-2.5">
          <h2 className="text-[16px] font-semibold text-charcoal m-0">Co wpływa na Twoją pozycję</h2>
          <span className="text-[12px] text-warm-gray">porównanie do top 20%</span>
        </div>

        <div className="space-y-3">
          {factors.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-4 shadow-sm grid grid-cols-[auto_1fr] gap-3">
              <span className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${statusDot[f.status]}`} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-charcoal m-0">{f.title}</h3>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${chipStyle[f.chipColor]}`}>
                    {f.chip}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2.5">
                  {f.values.map((v) => (
                    <div key={v.k} className="bg-[#f3f2ee] rounded-xl px-3 py-2.5">
                      <div className="text-[10.5px] uppercase tracking-[.06em] text-warm-gray font-semibold">{v.k}</div>
                      <div className="text-[14px] font-bold mt-0.5 text-charcoal tabular-nums">{v.v}</div>
                    </div>
                  ))}
                </div>

                <p className="text-[13px] text-[#3a3a3a] mt-2.5 m-0 leading-snug">{f.explain}</p>

                {f.action && (
                  <div className="mt-3 pt-3 border-t border-dashed border-black/10">
                    <div className="text-[10.5px] uppercase tracking-[.06em] text-charcoal font-bold flex items-center gap-1.5 before:content-['→']">
                      Co zrobić
                    </div>
                    <p className="text-[14px] mt-1 m-0 leading-snug text-charcoal">{f.action}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[11.5px] text-warm-gray leading-relaxed mx-1 mb-2">
        Mediana top 20% jest anonimowa i przeliczana co tydzień na podstawie sprzedawców w kategorii Buty. Nie pokazujemy danych konkretnych sprzedawców ani ich marż.
      </p>
    </div>
  );
}
