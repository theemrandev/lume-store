"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};

export default function WishlistPage() {
  const { addToCart, wishlist, toggleWishlist, getProductRating } = useShop();
  const [addedId, setAddedId] = useState(null);
  const [allAdded, setAllAdded] = useState(false);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const savedProducts = mounted
    ? products.filter((product) => wishlist.includes(product.id))
    : [];

  const handleAddToCart = (product) => {
    const color = product.colors?.[0]?.name || "Standard";
    const size = product.sizes?.[0]?.name || "Standard";

    addToCart(product, { color, size });

    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  const handleMoveToBag = (product) => {
    const color = product.colors?.[0]?.name || "Standard";
    const size = product.sizes?.[0]?.name || "Standard";

    addToCart(product, { color, size });
    toggleWishlist(product.id);
  };

  const handleAddAllToBag = () => {
    savedProducts.forEach((product) => {
      const color = product.colors?.[0]?.name || "Standard";
      const size = product.sizes?.[0]?.name || "Standard";
      addToCart(product, { color, size });
    });

    setAllAdded(true);
    setTimeout(() => setAllAdded(false), 1800);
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
          <span className="text-[#111111] font-medium">Wishlist</span>
        </nav>

        {/* Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Saved items
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Your <span className="italic font-normal">wishlist</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676]">
              {mounted
                ? `${savedProducts.length} ${
                    savedProducts.length === 1 ? "item" : "items"
                  } saved for later`
                : "Loading saved items..."}
            </p>
          </div>

          {mounted && savedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={handleAddAllToBag}
                className="inline-flex items-center justify-center bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer"
              >
                {allAdded ? "✓ Added all to bag" : "Add all to bag"}
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
              >
                Continue shopping
              </Link>
            </div>
          )}
        </div>

        {/* Loading State (Hydration-safe) */}
        {!mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
            {[1, 2, 3, 4].map((slot) => (
              <div key={slot} className="animate-pulse">
                <div className="aspect-[4/4.6] rounded-3xl bg-black/5 mb-3.5" />
                <div className="h-4 w-2/3 rounded bg-black/5 mb-2" />
                <div className="h-3 w-1/2 rounded bg-black/5" />
              </div>
            ))}
          </div>
        ) : savedProducts.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-black/5">
            <div className="w-12 h-12 rounded-full bg-[#F4F2ED] text-[#111111] flex items-center justify-center mx-auto mb-4">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h2 className="font-serif font-normal text-3xl text-[#111111] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-xs sm:text-sm text-[#767676] max-w-95 mx-auto mb-6">
              Tap the heart icon on any piece you love to keep it saved right
              here.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-[#111111] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-black/85 transition"
              >
                Explore collection
              </Link>
              <Link
                href="/sale"
                className="inline-flex items-center justify-center bg-[#F4F2ED] text-[#111111] text-sm font-medium px-6 py-3 rounded-full hover:bg-[#EAE5DC] transition"
              >
                Shop the sale
              </Link>
            </div>
          </div>
        ) : (
          /* Saved Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
            {savedProducts.map((product) => {
              const isAdded = addedId === product.id;
              const { average: ratingAvg, count: ratingCount } =
                getProductRating(product.id);

              return (
                <div key={product.id} className="group flex flex-col">
                  {/* Image Box */}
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

                    {/* Top-Right Remove / Heart Button */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white text-[#E5484D] flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="#E5484D"
                        stroke="#E5484D"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>

                    {/* Bottom-Left Quick Add */}
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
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

                  {/* Title & Price */}
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <Link
                      href={`/product/${product.id}`}
                      className="text-sm font-semibold text-[#111111] hover:underline"
                    >
                      {product.name}
                    </Link>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm font-semibold text-[#111111]">
                        ${product.price}
                      </span>
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <span className="text-xs text-[#767676] line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                    </div>
                  </div>

                  {/* Meta & Live Rating */}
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
                        <span className="text-[11px] text-[#D6D1C7]">
                          &#9733;
                        </span>
                        <span>No reviews</span>
                      </span>
                    )}
                  </div>

                  {/* Color Swatches */}
                  {product.colors?.length > 0 && (
                    <div className="flex items-center gap-1.5 mb-3">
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

                  {/* Bottom Actions: Move to bag + Remove */}
                  <div className="mt-auto pt-3 border-t border-black/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleMoveToBag(product)}
                      className="text-xs font-semibold text-[#111111] hover:underline cursor-pointer"
                    >
                      Move to bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="text-xs text-[#767676] hover:text-[#E5484D] transition cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}