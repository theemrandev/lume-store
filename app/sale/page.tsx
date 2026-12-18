"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};

interface ProductColor {
  name: string;
  hex: string;
}

interface ProductSize {
  name: string;
}

interface SaleProduct {
  id: number;
  name: string;
  category: string;
  meta?: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  badgeType?: string;
  image: string;
  bg: string;
  colors?: ProductColor[];
  sizes?: ProductSize[];
}

interface ProductRatingSummary {
  average: number;
  count: number;
  starCounts: Record<number, number>;
}

interface ShopContextValue {
  addToCart: (
    product: SaleProduct,
    options?: { qty?: number; color?: string; size?: string; meta?: string }
  ) => void;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  getProductRating: (productId: number) => ProductRatingSummary;
}

const saleProducts = (products as SaleProduct[]).filter(
  (p) =>
    p.badgeType === "sale" ||
    p.badgeType === "red" ||
    Boolean(p.originalPrice && p.originalPrice > p.price) ||
    p.badge?.toLowerCase().includes("sale") ||
    p.badge?.includes("%")
);

export default function SalePage() {
  const { addToCart, wishlist, toggleWishlist, getProductRating } =
    useShop() as unknown as ShopContextValue;
  const [addedId, setAddedId] = useState<number | null>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const handleQuickAdd = (product: SaleProduct) => {
    const color = product.colors?.[0]?.name || "Standard";
    const size = product.sizes?.[0]?.name || "Standard";

    addToCart(product, { color, size });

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
          <span className="text-[#111111] font-medium">Sale</span>
        </nav>

        {/* Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block bg-[#E5484D] text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full mb-3">
              Limited time markdowns
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Summer <span className="italic font-normal">sale</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676]">
              {saleProducts.length}{" "}
              {saleProducts.length === 1 ? "discounted item" : "discounted items"}{" "}
              &middot; While stocks last
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Browse full shop
          </Link>
        </div>

        {/* Sale Products Grid */}
        {saleProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-black/5">
            <h2 className="font-serif font-normal text-3xl text-[#111111] mb-2">
              No active markdowns right now
            </h2>
            <p className="text-xs sm:text-sm text-[#767676] mb-6">
              Check out the full collection for our latest releases.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-[#111111] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-black/85 transition"
            >
              Explore shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
            {saleProducts.map((product) => {
              const isWishlisted = mounted && wishlist.includes(product.id);
              const isAdded = addedId === product.id;
              const { average: ratingAvg, count: ratingCount } = mounted
                ? getProductRating(product.id)
                : { average: 0, count: 0 };
              const discountPct =
                product.originalPrice && product.originalPrice > product.price
                  ? Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )
                  : 0;
              const badgeText =
                product.badge || (discountPct > 0 ? `-${discountPct}%` : "Sale");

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

                    {/* Sale Badge */}
                    <span className="absolute top-3.5 left-3.5 bg-[#E5484D] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                      {badgeText}
                    </span>

                    {/* Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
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

                    {/* Quick Add Button */}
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
                  {product.colors && product.colors.length > 0 && (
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
        )}
      </div>
    </section>
  );
}