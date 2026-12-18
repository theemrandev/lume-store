"use client";

import { useState } from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

export default function CartContent({
  items,
  onUpdateQty,
  onRemove,
  giftWrap,
  setGiftWrap,
}) {
  const { promoCode, setPromoCode, wishlist, toggleWishlist } = useShop();
  const [promoInput, setPromoInput] = useState(promoCode || "");
  const [promoError, setPromoError] = useState("");

  const handlePromoAction = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();

    if (promoCode && code === promoCode) {
      setPromoCode("");
      setPromoInput("");
      setPromoError("");
    } else if (code === "LUME15") {
      setPromoCode("LUME15");
      setPromoInput("LUME15");
      setPromoError("");
    } else if (!code) {
      setPromoError("Please enter a promo code.");
    } else {
      setPromoError("Invalid code. Try LUME15");
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12;
  const estimatedTax = subtotal * 0.08;
  const discount = promoCode === "LUME15" ? subtotal * 0.15 : 0;
  const giftWrapFee = giftWrap && items.length > 0 ? 6 : 0;
  const total = Math.max(
    0,
    subtotal + shipping + estimatedTax - discount + giftWrapFee
  );
  const installment = total / 4;

  return (
    <section className="w-full pb-20">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-black/5">
            <h2 className="font-serif font-normal text-3xl text-[#111111] mb-2">
              Your bag is empty
            </h2>
            <p className="text-sm text-[#767676] mb-6">
              Looks like you haven&rsquo;t added anything to your bag yet.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-[#111111] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-black/85 transition"
            >
              Explore collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT COLUMN: CART ITEMS + GIFT WRAPPING */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const isSaved = wishlist.includes(item.id);
                const isSaleBadge = item.badge?.toLowerCase().includes("sale");

                return (
                  <div
                    key={`${item.id}-${item.meta}`}
                    className="bg-white rounded-3xl p-4 sm:p-5 border border-black/5 flex flex-col sm:flex-row gap-4 sm:gap-5"
                  >
                    {/* Product Thumbnail */}
                    <Link
                      href={`/product/${item.id}`}
                      className="w-full sm:w-31.5 h-40 sm:h-31.5 rounded-[18px] overflow-hidden shrink-0 block"
                      style={{ backgroundColor: item.bg }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between gap-4">
                      {/* Top Row: Title, Meta, Price */}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/product/${item.id}`}
                            className="text-base sm:text-[17px] font-semibold text-[#111111] leading-snug hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-[#767676] mt-1">
                            {item.meta}
                          </p>
                          {item.badge && (
                            <span
                              className={`inline-block mt-2 text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                                isSaleBadge
                                  ? "bg-[#E25555] text-white"
                                  : "bg-[#C8F542] text-[#111111]"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-base sm:text-[17px] font-semibold text-[#111111]">
                            ${(item.price * item.qty).toFixed(2)}
                          </p>
                          {item.originalPrice && (
                            <p className="text-xs text-[#767676] line-through mt-0.5">
                              ${(item.originalPrice * item.qty).toFixed(2)}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Bottom Row: Qty Stepper + Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        {/* Quantity Stepper */}
                        <div className="inline-flex items-center border border-black/10 rounded-full p-1 bg-[#FAF9F6]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1, item.meta)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 transition cursor-pointer"
                          >
                            &minus;
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-[#111111]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1, item.meta)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 transition cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        {/* Save for later & Remove */}
                        <div className="flex items-center gap-4 text-xs text-[#767676]">
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            className={`inline-flex items-center gap-1.5 hover:text-[#111111] transition cursor-pointer ${
                              isSaved ? "text-[#111111] font-medium" : ""
                            }`}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill={isSaved ? "#111111" : "none"}
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            <span>{isSaved ? "Saved" : "Save for later"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onRemove(item.id, item.meta)}
                            className="inline-flex items-center gap-1.5 hover:text-[#E25555] transition cursor-pointer"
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
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              <path d="M10 11v6" />
                              <path d="M14 11v6" />
                            </svg>
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Gift Wrapping Option */}
              <div className="border border-dashed border-black/15 rounded-[20px] p-4 sm:p-5 flex items-center justify-between gap-4 bg-white/40">
                <div className="flex items-center gap-3.5">
                  <span className="w-9 h-9 rounded-xl bg-white border border-black/5 flex items-center justify-center text-[#111111] shrink-0">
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
                      <polyline points="20 12 20 22 4 22 4 12" />
                      <rect x="2" y="7" width="20" height="5" />
                      <line x1="12" y1="22" x2="12" y2="7" />
                      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                      Add gift wrapping + handwritten note
                    </p>
                    <p className="text-xs text-[#767676] mt-0.5">
                      Recycled paper, linen ribbon &middot; $6.00
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={giftWrap}
                  onClick={() => setGiftWrap(!giftWrap)}
                  className={`w-10 h-5 rounded-full p-0.5 transition flex items-center shrink-0 cursor-pointer ${
                    giftWrap
                      ? "bg-[#111111] justify-end"
                      : "bg-black/15 justify-start"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full transition ${
                      giftWrap ? "bg-[#C8F542]" : "bg-white"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <aside className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-black/5 shadow-xs lg:sticky lg:top-6">
              <h2 className="text-lg font-semibold text-[#111111] mb-5">
                Order summary
              </h2>

              {/* Price Breakdown */}
              <div className="space-y-3 text-xs sm:text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#767676]">
                    Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
                  </span>
                  <span className="font-medium text-[#111111]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#767676]">Shipping</span>
                  <span
                    className={`font-medium ${
                      shipping === 0 ? "text-[#1E8E5A]" : "text-[#111111]"
                    }`}
                  >
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#767676]">Estimated tax</span>
                  <span className="font-medium text-[#111111]">
                    ${estimatedTax.toFixed(2)}
                  </span>
                </div>

                {giftWrap && giftWrapFee > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#767676]">Gift wrapping</span>
                    <span className="font-medium text-[#111111]">
                      ${giftWrapFee.toFixed(2)}
                    </span>
                  </div>
                )}

                {discount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#767676]">
                      Discount ({promoCode})
                    </span>
                    <span className="font-medium text-[#1E8E5A]">
                      -${discount.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              {/* Promo Code Input */}
              <div className="mt-5 mb-6">
                <form
                  onSubmit={handlePromoAction}
                  className="flex items-center gap-2"
                >
                  <div className="flex-1 flex items-center gap-2 bg-[#F4F1EB] rounded-xl px-3.5 py-2.5 text-xs text-[#111111]">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#767676"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                      <line x1="7" y1="7" x2="7.01" y2="7" />
                    </svg>
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError("");
                      }}
                      placeholder="Promo code (LUME15)"
                      className="w-full bg-transparent outline-none font-medium uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl border border-[#111111] text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition cursor-pointer"
                  >
                    {promoCode && promoInput.trim().toUpperCase() === promoCode
                      ? "Applied"
                      : "Apply"}
                  </button>
                </form>
                {promoError && (
                  <p className="text-[11px] text-[#E25555] mt-1.5 px-1">
                    {promoError}
                  </p>
                )}
              </div>

              {/* Total Row */}
              <div className="pt-5 border-t border-black/10 flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm font-semibold text-[#111111]">Total</p>
                  <p className="text-[11px] text-[#767676]">Including VAT</p>
                </div>
                <p className="font-serif font-normal text-[36px] sm:text-[40px] leading-none text-[#111111]">
                  ${total.toFixed(2)}
                </p>
              </div>

              {/* Secure Checkout Button */}
              <Link
                href="/checkout"
                className="w-full bg-[#111111] hover:bg-black/85 text-white text-sm font-medium py-3.5 rounded-full flex items-center justify-center gap-2 transition mb-3"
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
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Secure checkout</span>
              </Link>

              {/* Express Payment Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <Link
                  href="/checkout"
                  className="bg-[#111111] text-white text-xs font-semibold py-2.5 rounded-full hover:bg-black/85 transition text-center"
                >
                  Apple Pay
                </Link>
                <Link
                  href="/checkout"
                  className="bg-[#F4F1EB] text-[#111111] text-xs font-semibold py-2.5 rounded-full hover:bg-[#EAE5DC] transition text-center"
                >
                  G Pay
                </Link>
                <Link
                  href="/checkout"
                  className="bg-[#F4F1EB] text-[#111111] text-xs font-semibold py-2.5 rounded-full hover:bg-[#EAE5DC] transition text-center"
                >
                  PayPal
                </Link>
              </div>

              {/* Installment Note */}
              <p className="text-center text-[11px] text-[#767676] mb-5">
                or 4 interest-free payments of ${installment.toFixed(2)}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/5 text-[11px] text-[#555555]">
                <span className="inline-flex items-center gap-1">
                  <span className="text-[#111111] font-bold">&#10003;</span> SSL
                  secure
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="text-[#111111] font-bold">&#10003;</span>{" "}
                  30-day returns
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="text-[#111111] font-bold">&#10003;</span>{" "}
                  2-year warranty
                </span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}