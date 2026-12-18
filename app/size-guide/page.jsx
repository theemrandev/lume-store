"use client";

import { useState } from "react";
import Link from "next/link";

const CATEGORIES = ["All", "Bags", "Footwear", "Apparel", "Watches"];

const SIZE_GUIDES = [
  {
    id: "Bags",
    title: "Bags",
    subtitle: "External dimensions measured flat in inches & cm.",
    shopHref: "/shop?category=Bags",
    headers: ["Size", "Dimensions", "Best for"],
    rows: [
      ["Mini", "9 × 7 × 4 in (23 × 18 × 10 cm)", "Phone, wallet & keys"],
      [
        "Standard",
        "14 × 11 × 5.5 in (36 × 28 × 14 cm)",
        '14" laptop & daily carry',
      ],
      [
        "Large",
        "17 × 13 × 6.5 in (43 × 33 × 17 cm)",
        '16" laptop & overnight',
      ],
    ],
    tip: "Measure your laptop diagonally and leave about 1 inch of clearance around the width for comfortable zip or snap closure.",
  },
  {
    id: "Footwear",
    title: "Footwear",
    subtitle: "Measure heel to toe against a wall. If between sizes, size up.",
    shopHref: "/shop?category=Footwear",
    headers: ["US", "EU", "Foot length"],
    rows: [
      ["7", "40", "25.0 cm"],
      ["8", "41", "25.8 cm"],
      ["9", "42", "26.7 cm"],
      ["10", "43", "27.5 cm"],
      ["11", "44", "28.3 cm"],
    ],
    tip: "Measure later in the day when feet are slightly wider from walking, wearing the socks you plan to pair with the shoes.",
  },
  {
    id: "Apparel",
    title: "Apparel",
    subtitle: "Relaxed silhouette. Take your usual size for an easy drape.",
    shopHref: "/shop?category=Apparel",
    headers: ["Size", "Chest", "Length"],
    rows: [
      ["S", "36–38 in (91–97 cm)", "27.5 in (70 cm)"],
      ["M", "39–41 in (99–104 cm)", "28.5 in (72 cm)"],
      ["L", "42–44 in (107–112 cm)", "29.5 in (75 cm)"],
      ["XL", "45–47 in (114–119 cm)", "30.5 in (77 cm)"],
    ],
    tip: "For chest width, wrap a soft tape horizontally around the fullest part of your chest without pulling tight.",
  },
  {
    id: "Watches",
    title: "Watches",
    subtitle: "Case measurements exclude the crown.",
    shopHref: "/shop?category=Watches",
    headers: ["Size", "Case diameter", "Wrist fit"],
    rows: [
      ["36 mm", "36 mm · 7.5 mm thin", "140–185 mm"],
      ["40 mm", "40 mm · 8.0 mm thin", "155–205 mm"],
    ],
    tip: "Wrap a strip of paper snugly around your wrist bone, mark the overlap, and measure it flat on a ruler.",
  },
];

const FOOTWEAR_SIZES = [
  { us: "7", eu: "40", cm: 25.0 },
  { us: "8", eu: "41", cm: 25.8 },
  { us: "9", eu: "42", cm: 26.7 },
  { us: "10", eu: "43", cm: 27.5 },
  { us: "11", eu: "44", cm: 28.3 },
];

const HOW_TO_MEASURE = [
  {
    step: "01",
    title: "Use a soft tape or paper strip",
    body: "Keep the tape level and relaxed against the body, bag, or wrist so measurements reflect comfortable everyday fit.",
  },
  {
    step: "02",
    title: "Measure flat on a hard surface",
    body: "For footwear, place your heel flush against a wall on a sheet of paper, mark your longest toe, and measure in cm.",
  },
  {
    step: "03",
    title: "Between two sizes?",
    body: "For relaxed layering or everyday walking comfort, choosing the larger size generally feels easier over long days.",
  },
];

function getFootwearSuggestion(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) {
    return {
      status: "invalid",
      message: "Enter a valid length in centimeters (for example, 26.2).",
    };
  }

  if (value < 24.0) {
    return {
      status: "out",
      message:
        "Below our listed chart range (25.0–28.3 cm). Reach out if you need help picking a size.",
    };
  }

  if (value > 28.3) {
    return {
      status: "out",
      message:
        "Above our largest listed size (US 11 / EU 44 at 28.3 cm). Contact hello@lume.store for availability.",
    };
  }

  const match = FOOTWEAR_SIZES.find((row) => value <= row.cm);
  if (!match) return null;

  const isExact = value === match.cm;
  return {
    status: "match",
    match,
    note: isExact
      ? "Exact chart match."
      : `Rounded up from ${value.toFixed(1)} cm for comfortable clearance.`,
  };
}

export default function SizeGuidePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [footCm, setFootCm] = useState("");

  const visibleGuides =
    activeCategory === "All"
      ? SIZE_GUIDES
      : SIZE_GUIDES.filter((guide) => guide.id === activeCategory);

  const footSuggestion = getFootwearSuggestion(footCm);

  return (
    <section className="w-full pt-8 pb-20 sm:pt-10">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-[13px] text-[#767676] mb-4"
        >
          <Link href="/" className="hover:text-[#111111] transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/help" className="hover:text-[#111111] transition">
            Help
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">Size guide</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Fit &amp; dimensions
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Size <span className="italic font-normal">guide</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-125">
              Compare measurements across bags, footwear, apparel, and watches—
              plus a quick foot-length finder so you can order with confidence.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Shop all products
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-[#111111] text-white"
                    : "bg-white text-[#111111] border border-black/10 hover:bg-[#F4F2ED]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Size Chart Cards */}
        <div className="space-y-6 mb-12">
          {visibleGuides.map((guide) => (
            <div
              key={guide.id}
              id={guide.id.toLowerCase()}
              className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                    Category chart
                  </span>
                  <h2 className="font-serif font-normal text-3xl sm:text-[38px] leading-none tracking-tight text-[#111111] mb-2">
                    {guide.title}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#555555]">
                    {guide.subtitle}
                  </p>
                </div>

                <Link
                  href={guide.shopHref}
                  className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 transition shrink-0"
                >
                  <span>Shop {guide.title}</span>
                  <span>&rarr;</span>
                </Link>
              </div>

              <div className="bg-[#FAF9F6] rounded-[20px] border border-black/5 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-[13px]">
                  <thead>
                    <tr className="border-b border-black/10 text-[#767676]">
                      {guide.headers.map((header) => (
                        <th
                          key={header}
                          className="px-4 py-3 font-semibold whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 text-[#111111]">
                    {guide.rows.map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`px-4 py-3.5 whitespace-nowrap ${
                              cellIdx === 0
                                ? "font-semibold"
                                : "text-[#555555]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[11px] sm:text-xs text-[#767676] mt-4 leading-relaxed">
                <span className="font-semibold text-[#111111]">Fit tip:</span>{" "}
                {guide.tip}
              </p>

              {/* Interactive Footwear Size Finder */}
              {guide.id === "Footwear" && (
                <div className="mt-6 pt-5 border-t border-black/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="max-w-95">
                    <label
                      htmlFor="foot-length-cm"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Quick footwear finder (cm)
                    </label>
                    <p className="text-[11px] text-[#767676]">
                      Enter your heel-to-toe measurement (24.0–28.3 cm) to match
                      a US / EU size.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto">
                    <div className="flex items-center bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 h-10 sm:w-40 focus-within:border-[#111111]">
                      <input
                        id="foot-length-cm"
                        type="number"
                        step="0.1"
                        min="20"
                        max="32"
                        value={footCm}
                        onChange={(e) => setFootCm(e.target.value)}
                        placeholder="e.g. 26.2"
                        className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#111111]"
                      />
                      <span className="text-xs text-[#767676] ml-1.5">cm</span>
                    </div>

                    {footSuggestion?.status === "match" && (
                      <div className="bg-[#C8F542] text-[#111111] rounded-xl px-4 py-2 text-xs font-medium">
                        <span className="font-bold">
                          US {footSuggestion.match.us} / EU{" "}
                          {footSuggestion.match.eu}
                        </span>{" "}
                        <span className="text-[#111111]/80">
                          &middot; {footSuggestion.note}
                        </span>
                      </div>
                    )}

                    {footSuggestion && footSuggestion.status !== "match" && (
                      <p className="text-xs text-[#555555] max-w-65">
                        {footSuggestion.message}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* How to Measure Strip */}
        <div className="mb-12">
          <h2 className="font-serif font-normal text-[36px] sm:text-[42px] leading-none tracking-tight text-[#111111] mb-7">
            How to <span className="italic font-normal">measure</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_TO_MEASURE.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] text-xs font-semibold mb-4">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-125">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Unsure about fit?
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Free 30-day <span className="italic font-normal">exchanges</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Order with peace of mind—swapping a size or returning an unworn
              piece is free within 30 days of delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/returns"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Return policy
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Ask about sizing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}