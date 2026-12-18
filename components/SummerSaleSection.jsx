"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { products } from "@/data/products";

const STORAGE_KEY = "lume_sale_end_time";
// Default offer duration: 2 days, 14 hours, 36 mins, 9 secs
const DEFAULT_DURATION_SEC = 2 * 24 * 60 * 60 + 14 * 60 * 60 + 36 * 60 + 9;

const saleProducts = products.filter(
  (p) =>
    p.badgeType === "sale" ||
    p.badgeType === "red" ||
    Boolean(p.originalPrice && p.originalPrice > p.price) ||
    p.badge?.toLowerCase().includes("sale") ||
    p.badge?.includes("%")
);

const maxDiscount = saleProducts.reduce((max, product) => {
  let pct = 0;
  if (product.originalPrice && product.originalPrice > product.price) {
    pct = Math.round(
      ((product.originalPrice - product.price) / product.originalPrice) * 100
    );
  } else if (product.badge) {
    const match = product.badge.match(/(\d+)\s*%/);
    if (match) pct = Number(match[1]);
  }
  return Math.max(max, pct);
}, 0);

function getOrCreateEndTime() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(saved) && saved > Date.now()) {
      return saved;
    }
    const nextEnd = Date.now() + DEFAULT_DURATION_SEC * 1000;
    localStorage.setItem(STORAGE_KEY, String(nextEnd));
    return nextEnd;
  } catch {
    return Date.now() + DEFAULT_DURATION_SEC * 1000;
  }
}

export default function SummerSaleSection() {
  const [timeLeft, setTimeLeft] = useState(DEFAULT_DURATION_SEC);

  useEffect(() => {
    const endTime = getOrCreateEndTime();

    const update = () => {
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      setTimeLeft(remaining);
    };

    const syncId = setTimeout(update, 0);
    const timer = setInterval(update, 1000);

    return () => {
      clearTimeout(syncId);
      clearInterval(timer);
    };
  }, []);

  const days = String(Math.floor(timeLeft / (24 * 60 * 60))).padStart(2, "0");
  const hours = String(
    Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60))
  ).padStart(2, "0");
  const mins = String(Math.floor((timeLeft % (60 * 60)) / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  const countdownItems = [
    { value: days, label: "Days" },
    { value: hours, label: "Hours" },
    { value: mins, label: "Mins" },
    { value: secs, label: "Secs" },
  ];

  return (
    <section className="w-full py-10 sm:py-14">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        <div className="rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-[#111111]">
          {/* LEFT CONTENT */}
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            {/* Top Label */}
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#C8F542]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8F542]">
                Limited time offer
                {saleProducts.length > 0 &&
                  ` · ${saleProducts.length} ${
                    saleProducts.length === 1 ? "item" : "items"
                  }`}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-[44px] sm:text-[56px] lg:text-[62px] leading-[1.02] tracking-tight text-white mb-5">
              Summer Sale &mdash;
              <br />
              <span className="italic font-normal">
                up to {maxDiscount > 0 ? maxDiscount : 40}% off
              </span>
            </h2>

            {/* Description */}
            <p className="text-white/70 text-sm sm:text-[15px] leading-relaxed max-w-105 mb-8">
              Our biggest markdowns of the season on accessories, bags and linen
              essentials. While stocks last.
            </p>

            {/* Countdown Boxes */}
            <div className="flex flex-wrap items-center gap-3 mb-9">
              {countdownItems.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#1C1C1C] border border-white/10 rounded-2xl w-17.5 sm:w-19.5 py-3.5 text-center"
                >
                  <div className="font-serif text-2xl sm:text-[28px] text-white leading-none mb-1 tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-white/55">{item.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div>
              <Link
                href="/sale"
                className="inline-flex items-center gap-4 bg-[#C8F542] text-[#111111] text-sm font-semibold pl-6 pr-2 py-2 rounded-full hover:brightness-95 transition"
              >
                <span>Shop the sale</span>
                <span className="w-8 h-8 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative min-h-85 lg:min-h-120 bg-[#222222]">
            <img
              src="/images/cat-accessories.jpg"
              alt="Summer Sale Accessories"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}