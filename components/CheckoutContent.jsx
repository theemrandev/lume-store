"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};

export default function CheckoutContent({ onOrderComplete }) {
  const {
    cart,
    promoCode,
    setPromoCode,
    giftWrap,
    subtotal,
    shipping,
    estimatedTax,
    discount,
    giftWrapFee,
    total,
    clearCart,
  } = useShop();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [shippingMethod, setShippingMethod] = useState("express");
  const [paymentTab, setPaymentTab] = useState("card");
  const [sameAsDelivery, setSameAsDelivery] = useState(true);
  const [editingContact, setEditingContact] = useState(true);
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [formError, setFormError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  const [form, setForm] = useState({
    email: "",
    phone: "",
    country: "United States",
    firstName: "",
    lastName: "",
    address: "",
    apt: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    cardName: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError("");
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "LUME15") {
      setPromoCode("LUME15");
      setPromoInput("");
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try LUME15");
    }
  };

  const handlePlaceOrder = (expressMethod = null) => {
    if (cart.length === 0) return;

    if (
      !form.email.trim() ||
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.zip.trim()
    ) {
      setFormError("Please complete your contact and delivery address fields.");
      return;
    }

    if (!expressMethod && paymentTab === "card") {
      if (
        !form.cardNumber.trim() ||
        !form.expiry.trim() ||
        !form.cvc.trim() ||
        !form.cardName.trim()
      ) {
        setFormError("Please complete your card payment details.");
        return;
      }
    }

    const paymentLabel =
      expressMethod ||
      (paymentTab === "card"
        ? "Card"
        : paymentTab === "klarna"
        ? "Klarna · Pay in 4"
        : "PayPal");

    const cityStateZip = [
      form.city.trim(),
      form.state.trim(),
      form.zip.trim(),
    ]
      .filter(Boolean)
      .join(", ");

    const orderSnapshot = {
      orderNumber: `LM-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      subtotal,
      shipping,
      estimatedTax,
      discount,
      giftWrapFee,
      total,
      paymentMethod: paymentLabel,
      shippingMethod,
      email: form.email.trim(),
      fullName: `${form.firstName} ${form.lastName}`.trim(),
      addressLine: [form.address.trim(), form.apt.trim()]
        .filter(Boolean)
        .join(", "),
      cityLine: [cityStateZip, form.country].filter(Boolean).join(" — "),
    };

    setFormError("");
    setPlacedOrder(orderSnapshot);
    clearCart();
    onOrderComplete?.();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mounted) {
    return (
      <section className="w-full py-20">
        <div className="max-w-340 mx-auto px-4 sm:px-8 text-sm text-[#767676]">
          Loading checkout...
        </div>
      </section>
    );
  }

  if (placedOrder) {
    return (
      <section className="w-full py-12 sm:py-20">
        <div className="max-w-190 mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-[28px] p-7 sm:p-10 border border-black/5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-[#C8F542] text-[#111111] flex items-center justify-center shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-medium text-[#767676]">
                  Order confirmed &middot; {placedOrder.orderNumber}
                </p>
                <h1 className="font-serif font-normal text-[32px] sm:text-[42px] leading-tight text-[#111111]">
                  Thank you,{" "}
                  <span className="italic font-normal">
                    {placedOrder.fullName.split(" ")[0]}.
                  </span>
                </h1>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
              We&apos;ve sent a confirmation receipt to{" "}
              <strong className="text-[#111111]">{placedOrder.email}</strong>.
              Your order is being prepared via{" "}
              <strong className="text-[#111111]">
                {placedOrder.shippingMethod === "express"
                  ? "Express delivery"
                  : "Standard delivery"}
              </strong>
              .
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4F1EB] rounded-2xl p-4 sm:p-5 text-xs">
              <div>
                <p className="text-[#767676] mb-1">Shipping to</p>
                <p className="font-semibold text-[#111111]">
                  {placedOrder.fullName}
                </p>
                <p className="text-[#555555]">{placedOrder.addressLine}</p>
                <p className="text-[#555555]">{placedOrder.cityLine}</p>
              </div>
              <div>
                <p className="text-[#767676] mb-1">Payment method</p>
                <p className="font-semibold text-[#111111]">
                  {placedOrder.paymentMethod}
                </p>
                <p className="text-[#555555] mt-1">
                  Total paid:{" "}
                  <strong className="text-[#111111]">
                    ${placedOrder.total.toFixed(2)}
                  </strong>
                </p>
              </div>
            </div>

            <div className="divide-y divide-black/5 border-t border-b border-black/5">
              {placedOrder.items.map((item) => (
                <div
                  key={`${item.id}-${item.meta}`}
                  className="py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl overflow-hidden shrink-0"
                      style={{ backgroundColor: item.bg }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        {item.name}{" "}
                        <span className="text-[#767676] font-normal">
                          &times; {item.qty}
                        </span>
                      </p>
                      <p className="text-[11px] text-[#767676]">{item.meta}</p>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#111111] shrink-0">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/shop"
                className="flex-1 h-12 bg-[#111111] hover:bg-black/85 text-white text-sm font-semibold rounded-full flex items-center justify-center transition"
              >
                Continue shopping
              </Link>
              <Link
                href="/"
                className="flex-1 h-12 bg-[#F4F1EB] hover:bg-[#EAE5DC] text-[#111111] text-sm font-semibold rounded-full flex items-center justify-center transition"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="w-full py-20">
        <div className="max-w-135 mx-auto px-4 sm:px-8 text-center">
          <div className="bg-white rounded-[28px] p-10 border border-black/5 space-y-4">
            <h1 className="font-serif font-normal text-[36px] text-[#111111]">
              Your bag is <span className="italic font-normal">empty.</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#666666]">
              Add a few pieces from the store before heading to checkout.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex h-12 px-8 bg-[#111111] hover:bg-black/85 text-white text-sm font-semibold rounded-full items-center justify-center transition"
              >
                Explore shop
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-8 sm:py-12 pb-20">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: CHECKOUT FORM */}
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-serif font-normal text-[36px] sm:text-[46px] leading-[1.1] tracking-tight text-[#111111]">
              Almost there &mdash;{" "}
              <span className="italic font-normal">
                let&apos;s get it to you.
              </span>
            </h1>

            {/* Express Checkout Buttons */}
            <div>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handlePlaceOrder("Apple Pay")}
                  className="h-12 rounded-2xl bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  Apple Pay
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaceOrder("G Pay")}
                  className="h-12 rounded-2xl bg-white hover:bg-[#FAF9F6] border border-black/10 text-[#111111] text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  G Pay
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaceOrder("PayPal")}
                  className="h-12 rounded-2xl bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  PayPal
                </button>
              </div>
              <p className="text-center text-[11px] text-[#767676] mt-3">
                or pay with card
              </p>
            </div>

            {/* STEP 1: CONTACT */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-black/5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#111111] text-white text-xs font-semibold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                    Contact
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingContact((prev) => !prev)}
                  className="text-xs text-[#555555] underline underline-offset-2 hover:text-[#111111] cursor-pointer"
                >
                  {editingContact ? "Done" : "Edit"}
                </button>
              </div>

              {editingContact ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      autoComplete="off"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      autoComplete="off"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                </div>
              ) : (
                <p className="text-xs sm:text-[13px] text-[#767676]">
                  {form.email || "No email"} &nbsp;&middot;&nbsp;{" "}
                  {form.phone || "No phone"}
                </p>
              )}
            </div>

            {/* STEP 2: DELIVERY ADDRESS */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-black/5">
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#111111] text-white text-xs font-semibold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                    Delivery address
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                    Country / region
                  </label>
                  <select
                    value={form.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                    className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                  >
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                    <option value="Bangladesh">Bangladesh</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      First name
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="First name"
                      value={form.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      Last name
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="Last name"
                      value={form.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                    Address
                  </label>
                  <input
                    type="text"
                    autoComplete="off"
                    placeholder="Street address"
                    value={form.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                    Apartment, suite (optional)
                  </label>
                  <input
                    type="text"
                    autoComplete="off"
                    placeholder="Apt, suite (optional)"
                    value={form.apt}
                    onChange={(e) => handleChange("apt", e.target.value)}
                    className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="City"
                      value={form.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      State / province
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="State or province"
                      value={form.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      ZIP code
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="ZIP code"
                      value={form.zip}
                      onChange={(e) => handleChange("zip", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 3: SHIPPING METHOD */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-black/5">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-6 h-6 rounded-full bg-[#111111] text-white text-xs font-semibold flex items-center justify-center">
                  3
                </span>
                <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                  Shipping method
                </h2>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShippingMethod("express")}
                  className={`w-full text-left rounded-2xl p-4 border flex items-center justify-between gap-3 transition cursor-pointer ${
                    shippingMethod === "express"
                      ? "border-[#111111] bg-[#F4F1EB]/70"
                      : "border-black/10 bg-white hover:bg-[#FAF9F6]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                        shippingMethod === "express"
                          ? "border-[#111111] bg-[#111111]"
                          : "border-black/25"
                      }`}
                    >
                      {shippingMethod === "express" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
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
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        Express delivery
                      </p>
                      <p className="text-[11px] text-[#767676]">
                        Arrives in 1&ndash;2 days &middot; tracked
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#111111]">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod("standard")}
                  className={`w-full text-left rounded-2xl p-4 border flex items-center justify-between gap-3 transition cursor-pointer ${
                    shippingMethod === "standard"
                      ? "border-[#111111] bg-[#F4F1EB]/70"
                      : "border-black/10 bg-white hover:bg-[#FAF9F6]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                        shippingMethod === "standard"
                          ? "border-[#111111] bg-[#111111]"
                          : "border-black/25"
                      }`}
                    >
                      {shippingMethod === "standard" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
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
                      <rect x="1" y="3" width="15" height="13" />
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </svg>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        Standard delivery
                      </p>
                      <p className="text-[11px] text-[#767676]">
                        3&ndash;5 business days &middot; carbon neutral
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#111111]">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </button>
              </div>
            </div>

            {/* STEP 4: PAYMENT */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-black/5">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-6 h-6 rounded-full bg-[#111111] text-white text-xs font-semibold flex items-center justify-center">
                  4
                </span>
                <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                  Payment
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-5">
                <button
                  type="button"
                  onClick={() => setPaymentTab("card")}
                  className={`h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    paymentTab === "card"
                      ? "bg-[#111111] text-white"
                      : "bg-[#F4F1EB] text-[#111111] hover:bg-[#EAE5DC]"
                  }`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  <span>Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentTab("klarna")}
                  className={`h-10 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    paymentTab === "klarna"
                      ? "bg-[#111111] text-white"
                      : "bg-[#F4F1EB] text-[#111111] hover:bg-[#EAE5DC]"
                  }`}
                >
                  Klarna &middot; Pay in 4
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentTab("paypal")}
                  className={`h-10 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    paymentTab === "paypal"
                      ? "bg-[#111111] text-white"
                      : "bg-[#F4F1EB] text-[#111111] hover:bg-[#EAE5DC]"
                  }`}
                >
                  PayPal
                </button>
              </div>

              {paymentTab === "card" ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      Card number
                    </label>
                    <div className="flex items-center bg-white border border-[#111111] rounded-xl px-3.5 h-11">
                      <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="new-password"
                        placeholder="0000 0000 0000 0000"
                        value={form.cardNumber}
                        onChange={(e) =>
                          handleChange("cardNumber", e.target.value)
                        }
                        className="w-full bg-transparent text-xs sm:text-sm text-[#111111] outline-none"
                      />
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#767676"
                        strokeWidth="1.8"
                      >
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <line x1="2" y1="10" x2="22" y2="10" />
                      </svg>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                        Expiry date
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="MM / YY"
                        value={form.expiry}
                        onChange={(e) => handleChange("expiry", e.target.value)}
                        className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                        Security code (CVC)
                      </label>
                      <div className="flex items-center bg-[#F4F1EB] rounded-xl px-3.5 h-11">
                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="new-password"
                          placeholder="CVC"
                          value={form.cvc}
                          onChange={(e) => handleChange("cvc", e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-sm text-[#111111] outline-none"
                        />
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#767676"
                          strokeWidth="2"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="16" x2="12" y2="12" />
                          <line x1="12" y1="8" x2="12.01" y2="8" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#767676] mb-1.5">
                      Name on card
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="Full name on card"
                      value={form.cardName}
                      onChange={(e) => handleChange("cardName", e.target.value)}
                      className="w-full h-11 bg-[#F4F1EB] rounded-xl px-3.5 text-xs sm:text-sm text-[#111111] outline-none border border-transparent focus:border-[#111111]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setSameAsDelivery(!sameAsDelivery)}
                    className="flex items-center gap-2.5 pt-1 text-xs font-medium text-[#111111] cursor-pointer"
                  >
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                        sameAsDelivery
                          ? "bg-[#111111] border-[#111111] text-[#C8F542]"
                          : "bg-white border-black/25"
                      }`}
                    >
                      {sameAsDelivery && (
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    <span>Billing address same as delivery</span>
                  </button>
                </div>
              ) : (
                <div className="bg-[#F4F1EB] rounded-2xl p-4 text-xs text-[#555555]">
                  Click the button below to complete your order with{" "}
                  <strong className="text-[#111111]">
                    {paymentTab === "klarna" ? "Klarna" : "PayPal"}
                  </strong>
                  .
                </div>
              )}
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#E25555] px-1">
                {formError}
              </p>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={() => handlePlaceOrder()}
                className="w-full h-13 bg-[#111111] hover:bg-black/85 text-white text-sm font-semibold rounded-full flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8F542"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Pay ${total.toFixed(2)}</span>
              </button>

              <p className="text-center text-[11px] text-[#767676] leading-relaxed mt-3 max-w-md mx-auto">
                By placing your order you agree to our Terms of Service and
                Privacy Policy. Payments are encrypted and processed securely.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: YOUR ORDER SUMMARY */}
          <aside className="lg:col-span-5 bg-[#EAE6DD] rounded-3xl p-6 sm:p-7 lg:sticky lg:top-6">
            <div className="flex items-center justify-between gap-2 mb-5">
              <h2 className="text-base sm:text-lg font-semibold text-[#111111]">
                Your order
              </h2>
              <Link
                href="/cart"
                className="text-xs text-[#555555] underline underline-offset-2 hover:text-[#111111]"
              >
                Edit bag
              </Link>
            </div>

            <div className="space-y-4 mb-5">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.meta}`}
                  className="flex items-center justify-between gap-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative shrink-0">
                      <div
                        className="w-14 h-14 rounded-2xl overflow-hidden"
                        style={{ backgroundColor: item.bg }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center">
                        {item.qty}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#111111]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#767676] mt-0.5">
                        {item.meta}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm font-semibold text-[#111111] shrink-0">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {promoCode === "LUME15" ? (
              <div className="bg-white rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" />
                  </svg>
                  <span>LUME15 applied &mdash; 15% off</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPromoCode("")}
                  className="text-[11px] text-[#767676] hover:text-[#111111] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mb-5">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError("");
                    }}
                    placeholder="Promo code (LUME15)"
                    className="flex-1 h-10 bg-white rounded-xl px-3 text-xs text-[#111111] outline-none placeholder:text-[#888888]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 bg-[#111111] hover:bg-black/85 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoError && (
                  <p className="text-[11px] text-[#E25555] mt-1.5 px-1">
                    {promoError}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2.5 text-xs sm:text-[13px] pb-5 border-b border-black/10">
              <div className="flex items-center justify-between">
                <span className="text-[#666666]">Subtotal</span>
                <span className="font-medium text-[#111111]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#666666]">
                  {shippingMethod === "express"
                    ? "Express shipping"
                    : "Standard shipping"}
                </span>
                <span
                  className={`font-medium ${
                    shipping === 0 ? "text-[#1E8E5A]" : "text-[#111111]"
                  }`}
                >
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#666666]">Estimated tax</span>
                <span className="font-medium text-[#111111]">
                  ${estimatedTax.toFixed(2)}
                </span>
              </div>
              {giftWrap && giftWrapFee > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-[#666666]">Gift wrapping</span>
                  <span className="font-medium text-[#111111]">
                    ${giftWrapFee.toFixed(2)}
                  </span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-[#666666]">Discount</span>
                  <span className="font-medium text-[#1E8E5A]">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-end justify-between gap-4 py-5">
              <div>
                <p className="text-sm font-semibold text-[#111111]">Total</p>
                <p className="text-[11px] text-[#767676]">
                  USD &middot; incl. taxes
                </p>
              </div>
              <p className="font-serif font-normal text-[36px] sm:text-[42px] leading-none text-[#111111]">
                ${total.toFixed(2)}
              </p>
            </div>

            <div className="bg-[#C8F542] rounded-2xl p-4 flex items-center gap-3 text-[#111111]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <div>
                <p className="text-xs font-bold">lumé promise</p>
                <p className="text-[11px] text-[#111111]/85">
                  Free returns within 30 days &amp; 2-year warranty
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}