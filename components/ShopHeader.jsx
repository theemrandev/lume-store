"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";

const categories = [
  "All",
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Audio",
  "Watches",
  "Home",
];

const sortOptions = [
  "Featured",
  "Newest",
  "Price: Low to High",
  "Price: High to Low",
];

export default function ShopHeader({
  activeCategory,
  setActiveCategory,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
}) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setSortOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const filteredCount = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.meta?.toLowerCase().includes(normalizedQuery) ||
      product.description?.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  }).length;

  const trimmedSearch = searchQuery.trim();
  const breadcrumbLabel = trimmedSearch
    ? `Search: "${trimmedSearch}"`
    : activeCategory === "All"
    ? "All"
    : activeCategory;

  return (
    <section className="w-full pt-8 pb-6 sm:pt-10 sm:pb-8">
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
          <Link href="/shop" className="hover:text-[#111111] transition">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">{breadcrumbLabel}</span>
        </nav>

        {/* Title Row + Sort & View Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7">
          <div>
            <h1 className="font-serif font-normal text-[46px] sm:text-[58px] lg:text-[64px] leading-[1.02] tracking-tight text-[#111111] mb-2.5">
              {trimmedSearch ? (
                <>
                  Results for{" "}
                  <span className="italic font-normal">
                    &ldquo;{trimmedSearch}&rdquo;
                  </span>
                </>
              ) : activeCategory === "All" ? (
                <>
                  Women&rsquo;s{" "}
                  <span className="italic font-normal">collection</span>
                </>
              ) : (
                <>
                  {activeCategory}{" "}
                  <span className="italic font-normal">collection</span>
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm text-[#767676]">
              {filteredCount} {filteredCount === 1 ? "product" : "products"}{" "}
              &middot; Natural fabrics, made to last
            </p>
          </div>

          {/* Right Controls: Sort Dropdown + Grid/List Toggle */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            {/* Sort Dropdown */}
            <div ref={sortRef} className="relative">
              <button
                type="button"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((prev) => !prev)}
                className="inline-flex items-center gap-2.5 bg-white border border-black/10 rounded-full px-4 py-2.5 text-xs sm:text-sm cursor-pointer hover:bg-[#F9F8F6] transition"
              >
                <span className="text-[#767676]">Sort by:</span>
                <span className="font-semibold text-[#111111]">{sortBy}</span>
                <svg
                  className={`text-[#111111] transition-transform ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {sortOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-black/10 rounded-2xl shadow-md py-1.5 z-20">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSortBy(option);
                        setSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs sm:text-sm transition cursor-pointer ${
                        sortBy === option
                          ? "bg-[#F4F2ED] font-semibold text-[#111111]"
                          : "text-[#555555] hover:bg-[#F9F8F6]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grid / List View Toggle */}
            <div className="inline-flex items-center bg-white border border-black/10 rounded-full p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#111111] text-white"
                    : "text-[#111111] hover:bg-[#F4F2ED]"
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#111111] text-white"
                    : "text-[#111111] hover:bg-[#F4F2ED]"
                }`}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "bg-[#111111] text-white"
                    : "bg-white text-[#111111] border border-black/5 hover:bg-[#F4F2ED]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}