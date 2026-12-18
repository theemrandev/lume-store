"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};
const FREE_SHIPPING_THRESHOLD = 150;

const SIZE_GUIDES = {
  Bags: {
    subtitle: "External dimensions measured flat in inches & cm.",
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
  },
  Footwear: {
    subtitle: "Measure heel to toe against a wall. If between sizes, size up.",
    headers: ["US", "EU", "Foot length"],
    rows: [
      ["7", "40", "25.0 cm"],
      ["8", "41", "25.8 cm"],
      ["9", "42", "26.7 cm"],
      ["10", "43", "27.5 cm"],
      ["11", "44", "28.3 cm"],
    ],
  },
  Apparel: {
    subtitle: "Relaxed silhouette. Take your usual size for an easy drape.",
    headers: ["Size", "Chest", "Length"],
    rows: [
      ["S", "36–38 in (91–97 cm)", "27.5 in (70 cm)"],
      ["M", "39–41 in (99–104 cm)", "28.5 in (72 cm)"],
      ["L", "42–44 in (107–112 cm)", "29.5 in (75 cm)"],
      ["XL", "45–47 in (114–119 cm)", "30.5 in (77 cm)"],
    ],
  },
  Watches: {
    subtitle: "Case measurements exclude the crown.",
    headers: ["Size", "Case diameter", "Wrist fit"],
    rows: [
      ["36 mm", "36 mm · 7.5 mm thin", "140–185 mm"],
      ["40 mm", "40 mm · 8.0 mm thin", "155–205 mm"],
    ],
  },
};

function getSizeGuideData(product) {
  if (product?.category && SIZE_GUIDES[product.category]) {
    return SIZE_GUIDES[product.category];
  }

  return {
    subtitle: "Available measurements for this item.",
    headers: ["Option", "Details"],
    rows: (product?.sizes || []).map((s) => [s.name, s.dim || "Standard fit"]),
  };
}

function getStockCount(product) {
  if (typeof product?.stock === "number" && product.stock >= 0) {
    return product.stock;
  }
  const raw = String(product?.id ?? "1");
  const hash = raw.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return (hash % 7) + 3; // stable count (3–9) per product
}

function getDeliveryEstimate(businessDays = 5) {
  const now = new Date();
  const target = new Date(now);
  let added = 0;

  while (added < businessDays) {
    target.setDate(target.getDate() + 1);
    const day = target.getDay();
    if (day !== 0 && day !== 6) {
      added += 1;
    }
  }

  const shortDate = target.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const cutoff = new Date(now);
  cutoff.setHours(23, 59, 59, 999);
  const diffMinutes = Math.max(1, Math.floor((cutoff - now) / 60000));
  const hours = Math.floor(diffMinutes / 60);
  const minutes = diffMinutes % 60;
  const cutoffText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  return { shortDate, cutoffText };
}

function copyWithFallback(text) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "");
  temp.style.position = "fixed";
  temp.style.top = "0";
  temp.style.left = "0";
  temp.style.opacity = "0";
  temp.style.pointerEvents = "none";
  document.body.appendChild(temp);
  temp.focus({ preventScroll: true });
  temp.select();
  temp.setSelectionRange(0, text.length);

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(temp);
  }
  return ok;
}

export default function ProductDetailHero() {
  const params = useParams();
  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const product = products.find((item) => String(item.id) === String(rawId));

  if (!product) {
    return (
      <section className="w-full py-20">
        <div className="max-w-340 mx-auto px-4 sm:px-8 text-center">
          <h1 className="font-serif font-normal text-4xl text-[#111111] mb-3">
            Product not found
          </h1>
          <p className="text-sm text-[#767676] mb-6">
            We couldn&apos;t find the item you&apos;re looking for.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-[#111111] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-black/85 transition"
          >
            Back to shop
          </Link>
        </div>
      </section>
    );
  }

  return <ProductDetailHeroContent key={product.id} product={product} />;
}

function ProductDetailHeroContent({ product }) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist, getProductRating } = useShop();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const productImages = product.images?.length ? product.images : [product.image];
  const colors = product.colors || [];
  const sizes = product.sizes || [];

  const [activeImg, setActiveImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colors[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState(sizes[0]?.name || "");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("details");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [shareStatus, setShareStatus] = useState(""); // "" | "copied" | "error"
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const shareTimerRef = useRef(null);

  const delivery = mounted ? getDeliveryEstimate(5) : null;
  const stockCount = getStockCount(product);
  const isOutOfStock = product.inStock === false || stockCount === 0;
  const sizeGuide = getSizeGuideData(product);

  const { average: ratingAvg, count: reviewCount } = getProductRating(
    product.id
  );
  const filledStars = reviewCount > 0 ? Math.round(ratingAvg) : 0;

  const isWished = mounted && wishlist.includes(product.id);
  const hasDiscount = Boolean(
    product.originalPrice && product.originalPrice > product.price
  );

  const titleParts =
    product.italicWord && product.name.endsWith(product.italicWord)
      ? {
          main: product.name.slice(
            0,
            product.name.length - product.italicWord.length
          ),
          italic: product.italicWord,
        }
      : { main: product.name, italic: "" };

  useEffect(() => {
    return () => {
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isZoomOpen && !isSizeGuideOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsZoomOpen(false);
        setIsSizeGuideOpen(false);
      } else if (isZoomOpen && productImages.length > 1) {
        if (event.key === "ArrowRight") {
          setActiveImg((prev) => (prev + 1) % productImages.length);
        } else if (event.key === "ArrowLeft") {
          setActiveImg(
            (prev) => (prev - 1 + productImages.length) % productImages.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomOpen, isSizeGuideOpen, productImages.length]);

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? "" : key));
  };

  const showShareStatus = (status) => {
    setShareStatus(status);
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareStatus(""), 2200);
  };

  const handleShare = async () => {
    const url = window.location.href;
    let copied = false;

    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch (err) {
        console.warn("Clipboard API failed, trying fallback:", err);
      }
    }

    if (!copied) {
      copied = copyWithFallback(url);
    }

    if (copied) {
      showShareStatus("copied");
    } else {
      showShareStatus("error");
      window.prompt("Copy this link:", url);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, {
      qty,
      color: selectedColor || "Standard",
      size: selectedSize || "Standard",
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, {
      qty,
      color: selectedColor || "Standard",
      size: selectedSize || "Standard",
    });
    router.push("/checkout");
  };

  return (
    <section className="w-full pt-6 pb-16 sm:pt-8 sm:pb-20">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: THUMBNAILS + MAIN IMAGE */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3.5 sm:gap-4">
            {/* Vertical Thumbnails */}
            {productImages.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0">
                {productImages.map((src, idx) => {
                  const isActive = activeImg === idx;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveImg(idx)}
                      style={{ backgroundColor: product.bg }}
                      className={`w-16 h-16 sm:w-19 sm:h-19 rounded-[14px] overflow-hidden shrink-0 border-2 transition cursor-pointer ${
                        isActive
                          ? "border-[#111111]"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Image Container */}
            <div
              className="relative flex-1 aspect-4/4.5 rounded-3xl overflow-hidden"
              style={{ backgroundColor: product.bg }}
            >
              <img
                src={productImages[activeImg] || product.image}
                alt={product.name}
                onClick={() => setIsZoomOpen(true)}
                className="w-full h-full object-cover transition duration-300 cursor-zoom-in"
              />

              {/* Top-Left Badge */}
              {product.badge && (
                <span
                  className={`absolute top-4 left-4 text-[11px] font-semibold px-3 py-1 rounded-full pointer-events-none ${
                    product.badgeType === "sale" ||
                    product.badgeType === "red"
                      ? "bg-[#E25555] text-white"
                      : "bg-[#C8F542] text-[#111111]"
                  }`}
                >
                  {product.badge}
                </span>
              )}

              {/* Top-Right Zoom Button */}
              <button
                type="button"
                aria-label="Zoom image"
                onClick={() => setIsZoomOpen(true)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-xs transition cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </button>

              {/* Bottom-Center Pagination Dots */}
              {productImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xs">
                  {productImages.map((_, idx) => (
                    <button
                      key={`${product.id}-dot-${idx}`}
                      type="button"
                      onClick={() => setActiveImg(idx)}
                      aria-label={`View image ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        activeImg === idx
                          ? "w-4 bg-[#111111]"
                          : "w-1.5 bg-black/20 hover:bg-black/40"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: PRODUCT DETAILS */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Rating Row (Synced with ShopContext) */}
            <div className="flex items-center gap-2 text-xs text-[#111111] mb-2.5">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={
                      star <= filledStars ? "text-[#111111]" : "text-[#D6D1C7]"
                    }
                  >
                    &#9733;
                  </span>
                ))}
              </div>
              <a
                href="#reviews"
                className="text-[#555555] underline underline-offset-2 hover:text-[#111111]"
              >
                {reviewCount === 0
                  ? "No reviews yet"
                  : `${ratingAvg.toFixed(1)} · ${reviewCount} ${
                      reviewCount === 1 ? "review" : "reviews"
                    }`}
              </a>
            </div>

            {/* Title + Share & Wishlist Icons */}
            <div className="flex items-start justify-between gap-4 mb-3">
              <h1 className="font-serif font-normal text-[40px] sm:text-[48px] leading-[1.05] tracking-tight text-[#111111]">
                {titleParts.main}
                {titleParts.italic && (
                  <span className="italic font-normal">
                    {titleParts.italic}
                  </span>
                )}
              </h1>

              <div className="flex items-center gap-2 shrink-0 pt-1">
                <div className="relative">
                  <button
                    type="button"
                    aria-label={
                      shareStatus === "copied" ? "Link copied" : "Share product"
                    }
                    onClick={handleShare}
                    className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-[#F4F2ED] transition cursor-pointer"
                  >
                    {shareStatus === "copied" ? (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#111111"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#111111"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <polyline points="16 6 12 2 8 6" />
                        <line x1="12" y1="2" x2="12" y2="15" />
                      </svg>
                    )}
                  </button>

                  {shareStatus && (
                    <span
                      role="status"
                      className={`absolute right-0 top-11 z-20 whitespace-nowrap text-[11px] font-medium px-2.5 py-1 rounded-full shadow-sm ${
                        shareStatus === "copied"
                          ? "bg-[#111111] text-white"
                          : "bg-[#E25555] text-white"
                      }`}
                    >
                      {shareStatus === "copied" ? "Link copied!" : "Copy failed"}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    isWished ? "Remove from wishlist" : "Add to wishlist"
                  }
                  className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-[#F4F2ED] transition cursor-pointer"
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
              </div>
            </div>

            {/* Price Row */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-bold text-[#111111]">
                ${product.price.toFixed(2)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-sm text-[#767676] line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-[#C8F542] text-[#111111] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                    You save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#555555] mb-6">
              {product.description}
            </p>

            {/* Color Selector */}
            {colors.length > 0 && (
              <div className="mb-5">
                <p className="text-xs text-[#767676] mb-2.5">
                  Color:{" "}
                  <span className="font-semibold text-[#111111]">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex items-center gap-3">
                  {colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        title={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`w-7 h-7 rounded-full transition cursor-pointer ${
                          active
                            ? "ring-2 ring-offset-2 ring-[#111111] ring-offset-[#F4F1EB]"
                            : "border border-black/10"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <p className="text-[#767676]">
                    Size:{" "}
                    <span className="font-semibold text-[#111111]">
                      {selectedSize}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1 text-[#111111] font-medium hover:underline cursor-pointer"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z" />
                      <path d="m14.5 12.5 2-2" />
                      <path d="m11.5 9.5 2-2" />
                      <path d="m8.5 6.5 2-2" />
                      <path d="m17.5 15.5 2-2" />
                    </svg>
                    <span>Size guide</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {sizes.map((s) => {
                    const active = selectedSize === s.name;
                    return (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => setSelectedSize(s.name)}
                        className={`py-2.5 px-3 rounded-2xl text-center border transition cursor-pointer ${
                          active
                            ? "bg-[#111111] text-white border-[#111111]"
                            : "bg-white text-[#111111] border-black/10 hover:bg-[#FAF9F6]"
                        }`}
                      >
                        <span className="block text-xs font-semibold">
                          {s.name}
                        </span>
                        <span
                          className={`block text-[10px] mt-0.5 ${
                            active ? "text-white/75" : "text-[#767676]"
                          }`}
                        >
                          {s.dim}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Qty Stepper + Add to Bag */}
            <div className="flex items-center gap-3 mb-3">
              <div className="inline-flex items-center bg-white border border-black/10 rounded-full p-1 h-12">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 transition cursor-pointer"
                >
                  &minus;
                </button>
                <span className="w-8 text-center text-sm font-semibold text-[#111111]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 transition cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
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
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>
                  {addedFeedback
                    ? "Added to bag ✓"
                    : `Add to bag — $${(product.price * qty).toFixed(2)}`}
                </span>
              </button>
            </div>

            {/* Buy Now with Apple Pay */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-12 bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold rounded-full transition cursor-pointer mb-4"
            >
              Buy now with Apple Pay
            </button>

            {/* Stock Notice (Dynamic per product) */}
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#555555] mb-5">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isOutOfStock ? "bg-[#E25555]" : "bg-[#22C55E]"
                }`}
              />
              <span>
                {isOutOfStock ? (
                  "Currently out of stock"
                ) : (
                  <>
                    In stock &mdash; only {stockCount} left
                    {selectedColor ? ` in ${selectedColor}` : ""}.{" "}
                    {delivery
                      ? `Order in the next ${delivery.cutoffText} for delivery by ${delivery.shortDate}.`
                      : "Ships on the next business day."}
                  </>
                )}
              </span>
            </div>

            {/* Delivery & Returns Card */}
            <div className="bg-white rounded-[20px] border border-black/5 divide-y divide-black/5 mb-6">
              <div className="flex items-center gap-3.5 p-4">
                <span className="w-9 h-9 rounded-full bg-[#F4F1EB] flex items-center justify-center text-[#111111] shrink-0">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#111111]">
                    {delivery
                      ? `Free delivery by ${delivery.shortDate}`
                      : "Free standard delivery"}
                  </p>
                  <p className="text-[11px] text-[#767676] mt-0.5">
                    On orders over ${FREE_SHIPPING_THRESHOLD} &middot; Express
                    available
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4">
                <span className="w-9 h-9 rounded-full bg-[#F4F1EB] flex items-center justify-center text-[#111111] shrink-0">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#111111]">
                    Free 30-day returns
                  </p>
                  <p className="text-[11px] text-[#767676] mt-0.5">
                    Easy drop-off or home pickup
                  </p>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {/* Details & materials */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleAccordion("details")}
                  className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#111111] cursor-pointer"
                >
                  <span>Details &amp; materials</span>
                  <span className="text-base font-normal">
                    {openAccordion === "details" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "details" && (
                  <ul className="mt-3 space-y-2 text-xs text-[#555555]">
                    <li className="flex items-center gap-2">
                      <span className="text-[#111111] font-bold">&#10003;</span>
                      <span>Category: {product.category}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#111111] font-bold">&#10003;</span>
                      <span>Thoughtfully sourced, long-lasting materials</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#111111] font-bold">&#10003;</span>
                      <span>Crafted for everyday durability</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#111111] font-bold">&#10003;</span>
                      <span>2-year lumé warranty included</span>
                    </li>
                  </ul>
                )}
              </div>

              {/* Shipping & returns */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleAccordion("shipping")}
                  className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#111111] cursor-pointer"
                >
                  <span>Shipping &amp; returns</span>
                  <span className="text-base font-normal">
                    {openAccordion === "shipping" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "shipping" && (
                  <p className="mt-3 text-xs text-[#555555] leading-relaxed">
                    Free standard shipping on orders over $
                    {FREE_SHIPPING_THRESHOLD}. Express 2-day delivery available
                    at checkout. Free returns within 30 days.
                  </p>
                )}
              </div>

              {/* Care guide */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleAccordion("care")}
                  className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#111111] cursor-pointer"
                >
                  <span>Care guide</span>
                  <span className="text-base font-normal">
                    {openAccordion === "care" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "care" && (
                  <p className="mt-3 text-xs text-[#555555] leading-relaxed">
                    Wipe clean with a soft, dry cloth and store away from direct
                    sunlight or excess moisture when not in use.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image preview`}
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white text-[#111111] flex items-center justify-center shadow-md hover:scale-105 transition cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {productImages.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImg(
                    (prev) =>
                      (prev - 1 + productImages.length) % productImages.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#111111] flex items-center justify-center shadow-md transition cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImg((prev) => (prev + 1) % productImages.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#111111] flex items-center justify-center shadow-md transition cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[90vw] max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl"
            style={{ backgroundColor: product.bg }}
          >
            <img
              src={productImages[activeImg] || product.image}
              alt={`${product.name} zoomed view ${activeImg + 1}`}
              className="block max-w-[90vw] max-h-[85vh] w-auto h-auto object-contain"
            />
          </div>

          {productImages.length > 1 && (
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white/95 text-[#111111] text-xs font-medium px-3.5 py-1.5 rounded-full shadow-sm tabular-nums">
              {activeImg + 1} / {productImages.length}
            </span>
          )}
        </div>
      )}

      {/* Size Guide Modal */}
      {isSizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          onClick={() => setIsSizeGuideOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF9F6] rounded-[28px] w-full max-w-170 p-6 sm:p-8 border border-black/10 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                  {product.category}
                </span>
                <h2
                  id="size-guide-title"
                  className="font-serif font-normal text-3xl leading-none text-[#111111]"
                >
                  Size <span className="italic font-normal">guide</span>
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close size guide"
                onClick={() => setIsSizeGuideOpen(false)}
                className="w-9 h-9 rounded-full bg-white border border-black/10 text-[#111111] flex items-center justify-center hover:bg-[#F4F2ED] transition cursor-pointer shrink-0"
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
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <p className="text-xs sm:text-[13px] text-[#555555] mb-5">
              {sizeGuide.subtitle}
            </p>

            <div className="bg-white rounded-[20px] border border-black/5 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-[13px]">
                <thead>
                  <tr className="border-b border-black/10 text-[#767676]">
                    {sizeGuide.headers.map((header) => (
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
                  {sizeGuide.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`px-4 py-3 whitespace-nowrap ${
                            cellIdx === 0 ? "font-semibold" : "text-[#555555]"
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

            <p className="text-[11px] text-[#767676] mt-4">
              Unsure about fit? Free 30-day returns make exchanges simple.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}