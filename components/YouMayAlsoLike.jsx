"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};

export default function YouMayAlsoLike() {
  const params = useParams();
  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const { addToCart, wishlist, toggleWishlist, getProductRating } = useShop();
  const [addedId, setAddedId] = useState(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const relatedProducts = products
    .filter((p) => String(p.id) !== String(rawId))
    .slice(0, 4);

  const handleQuickAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  return (
    <section className="w-full pt-6 pb-20">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Heading */}
        <h2 className="font-serif font-normal text-[40px] sm:text-[52px] leading-none tracking-tight text-[#111111] mb-8">
          You may <span className="italic font-normal">also like</span>
        </h2>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
          {relatedProducts.map((product) => {
            const isWished = mounted && wishlist.includes(product.id);
            const isAdded = addedId === product.id;
            const { average: ratingAvg, count: ratingCount } = mounted
              ? getProductRating(product.id)
              : { average: 0, count: 0 };

            return (
              <div key={product.id} className="group flex flex-col">
                {/* Image Card */}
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
                        product.badgeType === "sale" ||
                        product.badgeType === "red"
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
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs transition cursor-pointer"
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
                    className={`absolute bottom-3.5 left-3.5 bg-[#111111] hover:bg-black/85 text-white text-xs font-medium px-3.5 py-2 rounded-full transition cursor-pointer ${
                      isAdded
                        ? "opacity-100"
                        : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    }`}
                  >
                    {isAdded ? "✓ Added" : "+ Quick add"}
                  </button>
                </div>

                {/* Title & Price */}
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
                  <span className="truncate">{product.meta}</span>
                  {ratingCount > 0 ? (
                    <span className="flex items-center gap-1 text-[#111111] shrink-0 whitespace-nowrap">
                      <span>&#9733;</span>
                      <span className="font-medium">{ratingAvg.toFixed(1)}</span>
                      <span className="text-[#767676]">({ratingCount})</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[#767676] shrink-0 whitespace-nowrap">
                      <span className="text-[#D6D1C7]">&#9733;</span>
                      <span>No reviews</span>
                    </span>
                  )}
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