"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};
const categories = ["All", "Footwear", "Bags", "Audio", "Watches"];
const bestSellerCategories = ["Footwear", "Bags", "Audio", "Watches"];

export default function BestSellersSection() {
  const { addToCart, wishlist, toggleWishlist, getProductRating } = useShop();
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedId, setAddedId] = useState(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const bestSellerProducts = bestSellerCategories
    .map((cat) => products.find((p) => p.category === cat))
    .filter(Boolean);

  const filteredProducts =
    activeCategory === "All"
      ? bestSellerProducts
      : products.filter((item) => item.category === activeCategory);

  const handleQuickAdd = (product) => {
    const color = product.colors?.[0]?.name || "Standard";
    const size = product.sizes?.[0]?.name || "Standard";

    addToCart(product, { color, size });

    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  const handlePrev = () => {
    const currentIndex = categories.indexOf(activeCategory);
    const prevIndex = (currentIndex - 1 + categories.length) % categories.length;
    setActiveCategory(categories[prevIndex]);
  };

  const handleNext = () => {
    const currentIndex = categories.indexOf(activeCategory);
    const nextIndex = (currentIndex + 1) % categories.length;
    setActiveCategory(categories[nextIndex]);
  };

  return (
    <section className="w-full py-12 sm:py-16">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Top Row: Heading + Filter Pills + Arrows */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Curated for you
            </span>
            <h2 className="font-serif text-[42px] sm:text-[52px] leading-none tracking-tight text-[#111111]">
              Best sellers <span className="italic font-normal">this week</span>
            </h2>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 mr-1">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "bg-white text-[#111111] hover:bg-[#F4F2ED]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous"
                className="w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center hover:bg-[#F4F2ED] transition cursor-pointer"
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
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next"
                className="w-9 h-9 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center hover:opacity-90 transition cursor-pointer"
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
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const isWishlisted = mounted && wishlist.includes(product.id);
            const isAdded = addedId === product.id;
            const { average: ratingAvg, count: ratingCount } = mounted
              ? getProductRating(product.id)
              : { average: 0, count: 0 };

            return (
              <div key={product.id} className="group flex flex-col">
                {/* Product Image Box */}
                <div
                  className="relative rounded-3xl overflow-hidden aspect-[4/4.6] mb-3.5"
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

                  {/* Top-Left Badge */}
                  {product.badge && (
                    <span
                      className={`absolute top-3.5 left-3.5 text-[11px] font-semibold px-3 py-1 rounded-full ${
                        product.badgeType === "sale" ||
                        product.badgeType === "red"
                          ? "bg-[#E5484D] text-white"
                          : "bg-[#C8F542] text-[#111111]"
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  {/* Top-Right Wishlist Button */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={
                      isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={isWishlisted ? "#E5484D" : "none"}
                      stroke={isWishlisted ? "#E5484D" : "currentColor"}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>

                  {/* Bottom-Left Quick Add Button */}
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className={`absolute bottom-3.5 left-3.5 bg-[#111111] text-white text-xs font-medium px-4 py-2 rounded-full flex items-center gap-1.5 transition duration-200 cursor-pointer hover:bg-[#222222] ${
                      isAdded
                        ? "opacity-100 translate-y-0"
                        : "opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0"
                    }`}
                  >
                    {isAdded ? (
                      <span>&#10003; Added</span>
                    ) : (
                      <>
                        <span className="text-sm leading-none">+</span>
                        <span>Quick add</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Product Details */}
                <div className="flex items-start justify-between gap-2 mb-1">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-sm font-semibold text-[#111111] hover:underline"
                  >
                    {product.name}
                  </Link>
                  <span className="text-sm font-semibold text-[#111111] shrink-0">
                    ${product.price}
                  </span>
                </div>

                {/* Meta & Rating */}
                <div className="flex items-center justify-between gap-2 text-xs text-[#767676] mb-2.5">
                  <span className="truncate">{product.meta}</span>
                  {ratingCount > 0 ? (
                    <span className="flex items-center gap-1 text-[#111111] font-medium shrink-0 whitespace-nowrap">
                      <span className="text-[11px]">&#9733;</span>
                      <span>{ratingAvg.toFixed(1)}</span>
                      <span className="text-[#767676] font-normal">
                        ({ratingCount})
                      </span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[#767676] shrink-0 whitespace-nowrap">
                      <span className="text-[11px] text-[#D6D1C7]">&#9733;</span>
                      <span>No reviews</span>
                    </span>
                  )}
                </div>

                {/* Color Swatches */}
                {product.colors?.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    {product.colors.map((color, idx) => (
                      <span
                        key={idx}
                        title={color.name}
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}