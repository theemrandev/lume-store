"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};
const lookIds = [7, 5, 6, 8];

export default function CompleteTheLook({ onAddToCart }) {
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const [addedId, setAddedId] = useState(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const recommendedProducts = lookIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const handleQuickAdd = (product) => {
    const color = product.colors?.[0]?.name || "Standard";
    const size = product.sizes?.[0]?.name || "Standard";
    const cartMeta = `Color: ${color} · Size: ${size}`;

    const cartPayload = {
      id: product.id,
      name: product.name,
      meta: cartMeta,
      price: product.price,
      originalPrice: product.originalPrice,
      badge: product.badge,
      image: product.image,
      bg: product.bg,
    };

    if (onAddToCart) {
      onAddToCart(cartPayload);
    } else {
      addToCart(product, { meta: cartMeta });
    }

    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  return (
    <section className="w-full pt-4 pb-20">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-serif font-normal text-[40px] sm:text-[50px] leading-none tracking-tight text-[#111111]">
            Complete <span className="italic font-normal">the look</span>
          </h2>

          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-white/80 hover:bg-white border border-black/10 text-[#111111] text-xs sm:text-sm font-medium pl-5 pr-2 py-2 rounded-full transition shrink-0"
          >
            <span>View all</span>
            <span className="w-8 h-8 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center">
              <svg
                width="14"
                height="14"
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

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
          {recommendedProducts.map((product) => {
            const isWished = mounted && wishlist.includes(product.id);
            const isAdded = addedId === product.id;

            return (
              <div key={product.id} className="group flex flex-col">
                {/* Product Image Card */}
                <div
                  className="relative aspect-[4/4.6] rounded-[22px] overflow-hidden mb-3.5"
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
                        product.badgeType === "sale"
                          ? "bg-[#E25555] text-white"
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
                      isWished ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition cursor-pointer"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill={isWished ? "#111111" : "none"}
                      stroke="#111111"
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
                    className="absolute bottom-3.5 left-3.5 bg-[#111111] hover:bg-black/85 text-white text-xs font-medium px-3.5 py-2 rounded-full transition cursor-pointer"
                  >
                    {isAdded ? "✓ Added" : "+ Quick add"}
                  </button>
                </div>

                {/* Product Title & Price */}
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-sm font-semibold text-[#111111] leading-snug hover:underline"
                  >
                    {product.name}
                  </Link>
                  <span className="text-sm font-semibold text-[#111111] shrink-0">
                    ${product.price}
                  </span>
                </div>

                {/* Meta & Rating */}
                <div className="flex items-center justify-between gap-2 mt-1 text-xs text-[#767676]">
                  <span>{product.meta}</span>
                  <span className="flex items-center gap-1 text-[#111111]">
                    <span>&#9733;</span>
                    <span className="font-medium">{product.rating}</span>
                    <span className="text-[#767676]">({product.reviews})</span>
                  </span>
                </div>

                {/* Color Dots */}
                {product.colors?.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-2.5">
                    {product.colors.map((dot, idx) => (
                      <span
                        key={idx}
                        title={dot.name}
                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: dot.hex }}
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