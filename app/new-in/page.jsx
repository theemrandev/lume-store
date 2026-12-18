"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};

function getCategoryList(items) {
  const seen = new Set();
  const categories = ["All"];
  for (const item of items) {
    if (item.category && !seen.has(item.category)) {
      seen.add(item.category);
      categories.push(item.category);
    }
  }
  return categories;
}

export default function NewInPage() {
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Pick items marked as New first; fall back to full catalog reversed so newest show first
  const newArrivals = useMemo(() => {
    const tagged = products.filter(
      (item) =>
        item.isNew ||
        (typeof item.badge === "string" &&
          item.badge.toLowerCase().includes("new"))
    );
    return tagged.length > 0 ? tagged : [...products].reverse();
  }, []);

  const categories = useMemo(
    () => getCategoryList(newArrivals),
    [newArrivals]
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [addedId, setAddedId] = useState(null);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? newArrivals
        : newArrivals.filter((item) => item.category === activeCategory);

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [newArrivals, activeCategory, sortBy]);

  const handleQuickAdd = (product) => {
    addToCart(product, {
      qty: 1,
      color: product.colors?.[0]?.name || "Standard",
      size: product.sizes?.[0]?.name || "Standard",
    });
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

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
          <span className="text-[#111111] font-medium">New in</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Latest drop
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              New <span className="italic font-normal">in</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-122.5">
              Fresh arrivals refined for everyday carry, dressing, and calm
              interiors. Free standard shipping on orders over $150.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            View full catalog
          </Link>
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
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

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-xs text-[#767676] tabular-nums">
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "item" : "items"}
            </span>
            <select
              aria-label="Sort new arrivals"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-black/10 rounded-full px-4 py-2 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {visibleProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-black/5">
            <p className="font-serif font-normal text-2xl text-[#111111] mb-2">
              No items in this category yet
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-2 bg-[#111111] text-white text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
            >
              Show all new arrivals
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => {
              const isWished = mounted && wishlist.includes(product.id);
              const isAdded = addedId === product.id;
              const hasDiscount = Boolean(
                product.originalPrice && product.originalPrice > product.price
              );

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-3xl border border-black/5 overflow-hidden flex flex-col"
                >
                  <div
                    className="relative aspect-[4/4.4] overflow-hidden"
                    style={{ backgroundColor: product.bg }}
                  >
                    <Link
                      href={`/product/${product.id}`}
                      className="block w-full h-full"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </Link>

                    <span className="absolute top-3.5 left-3.5 bg-[#C8F542] text-[#111111] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full pointer-events-none">
                      {product.badge || "New"}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        isWished ? "Remove from wishlist" : "Add to wishlist"
                      }
                      className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-xs transition cursor-pointer"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill={isWished ? "#111111" : "none"}
                        stroke="#111111"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#767676] mb-1">
                      {product.category}
                    </span>

                    <Link
                      href={`/product/${product.id}`}
                      className="text-sm font-semibold text-[#111111] hover:underline underline-offset-2 mb-2 line-clamp-1"
                    >
                      {product.name}
                    </Link>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm font-bold text-[#111111] tabular-nums">
                        ${product.price.toFixed(2)}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-[#767676] line-through tabular-nums">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="mt-auto w-full h-10 bg-[#111111] hover:bg-black/85 text-white text-xs font-medium rounded-full transition cursor-pointer"
                    >
                      {isAdded ? "Added to bag ✓" : "Add to bag"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Editorial Strip */}
        <div className="mt-14 bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Explore more
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight">
              Browse by{" "}
              <span className="italic font-normal">collection</span>
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
          >
            View collections
          </Link>
        </div>
      </div>
    </section>
  );
}