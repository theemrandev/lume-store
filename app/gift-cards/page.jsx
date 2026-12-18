"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};
const PRESET_AMOUNTS = [25, 50, 100, 150, 200, 250];
const MIN_AMOUNT = 10;
const MAX_AMOUNT = 1000;
const MAX_MESSAGE_LENGTH = 160;

const CARD_DESIGNS = [
  {
    id: "obsidian",
    name: "Obsidian",
    bg: "#111111",
    fg: "#FFFFFF",
    muted: "rgba(255,255,255,0.65)",
    accent: "#C8F542",
    accentText: "#111111",
    border: "rgba(255,255,255,0.12)",
  },
  {
    id: "lime",
    name: "Electric Lime",
    bg: "#C8F542",
    fg: "#111111",
    muted: "rgba(17,17,17,0.65)",
    accent: "#111111",
    accentText: "#C8F542",
    border: "rgba(17,17,17,0.12)",
  },
  {
    id: "sandstone",
    name: "Sandstone",
    bg: "#E8DFD3",
    fg: "#111111",
    muted: "rgba(17,17,17,0.62)",
    accent: "#111111",
    accentText: "#FFFFFF",
    border: "rgba(17,17,17,0.1)",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose your design & value",
    body: "Pick from three signature card styles and select a preset amount or enter a custom value from $10 to $1,000.",
  },
  {
    step: "02",
    title: "Send digitally or by mail",
    body: "Deliver instantly to their inbox on your chosen date, or ship a printed card tucked inside a woven linen sleeve.",
  },
  {
    step: "03",
    title: "Redeem whenever they like",
    body: "Gift cards work across every lumé collection online, carry no hidden fees, and never expire.",
  },
];

const FAQ_ITEMS = [
  {
    key: "expiry",
    question: "Do lumé gift cards expire?",
    answer:
      "Never. Both digital and printed gift cards hold their full value with no expiration date or maintenance fees.",
  },
  {
    key: "delivery",
    question: "When will the recipient receive their e-gift card?",
    answer:
      "If you leave the delivery date empty, e-gift cards are sent right away after checkout. You can also schedule a future date.",
  },
  {
    key: "printed",
    question: "How are printed gift cards packaged?",
    answer:
      "Printed cards arrive in a minimalist recycled-cotton sleeve with space for your handwritten or printed note. Standard shipping is free on orders over $150.",
  },
];

function getTodayLocalIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatMoney(value) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

function getGiftCardSvgDataUri(design, amount) {
  const formatted = formatMoney(amount);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="${design.bg}" />
    <rect x="28" y="88" width="344" height="224" rx="26" fill="${design.bg}" stroke="${design.border}" stroke-width="2" />
    <circle cx="332" cy="138" r="24" fill="${design.accent}" opacity="0.92" />
    <text x="56" y="148" font-family="Georgia, serif" font-size="38" fill="${design.fg}">lum&#233;</text>
    <text x="56" y="274" font-family="system-ui, sans-serif" font-size="14" letter-spacing="2.4" fill="${design.muted}">GIFT CARD</text>
    <text x="344" y="274" text-anchor="end" font-family="Georgia, serif" font-size="34" fill="${design.fg}">${formatted}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function GiftCardsPage() {
  const router = useRouter();
  const { addToCart } = useShop();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [selectedDesignId, setSelectedDesignId] = useState(CARD_DESIGNS[0].id);
  const [selectedPreset, setSelectedPreset] = useState(100);
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [customAmountInput, setCustomAmountInput] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("email");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [sendDate, setSendDate] = useState("");
  const [qty, setQty] = useState(1);
  const [formError, setFormError] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openFaq, setOpenFaq] = useState("expiry");

  const selectedDesign =
    CARD_DESIGNS.find((item) => item.id === selectedDesignId) ||
    CARD_DESIGNS[0];

  const parsedCustom = Number(customAmountInput);
  const effectiveAmount = isCustomAmount
    ? Number.isFinite(parsedCustom) && parsedCustom > 0
      ? Math.round(parsedCustom * 100) / 100
      : 0
    : selectedPreset;

  const minDate = mounted ? getTodayLocalIso() : undefined;

  const validateAndBuildProduct = () => {
    if (
      !Number.isFinite(effectiveAmount) ||
      effectiveAmount < MIN_AMOUNT ||
      effectiveAmount > MAX_AMOUNT
    ) {
      setFormError(
        `Please choose a gift card value between $${MIN_AMOUNT} and $${MAX_AMOUNT}.`
      );
      return null;
    }

    const cleanedEmail = recipientEmail.trim();
    if (deliveryMethod === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
        setFormError("Please enter a valid recipient email address.");
        return null;
      }
    }

    setFormError("");

    const metaParts = [selectedDesign.name];
    if (deliveryMethod === "email") {
      metaParts.push(`Email: ${cleanedEmail}`);
      if (sendDate) {
        metaParts.push(`Send: ${sendDate}`);
      }
    } else {
      metaParts.push("Printed card");
    }

    const cleanedRecipient = recipientName.trim();
    if (cleanedRecipient) {
      metaParts.push(`For: ${cleanedRecipient}`);
    }

    const amountKey = String(effectiveAmount).replace(".", "_");
    const product = {
      id: `gift-card-${amountKey}-${selectedDesign.id}-${deliveryMethod}`,
      name:
        deliveryMethod === "email"
          ? "lumé Digital Gift Card"
          : "lumé Printed Gift Card",
      price: effectiveAmount,
      originalPrice: null,
      badge: deliveryMethod === "email" ? "Digital" : "Printed",
      image: getGiftCardSvgDataUri(selectedDesign, effectiveAmount),
      bg: selectedDesign.bg,
    };

    return { product, meta: metaParts.join(" · ") };
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    const built = validateAndBuildProduct();
    if (!built) return;

    addToCart(built.product, { qty, meta: built.meta });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2400);
  };

  const handleBuyNow = () => {
    const built = validateAndBuildProduct();
    if (!built) return;

    addToCart(built.product, { qty, meta: built.meta });
    router.push("/checkout");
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
          <span className="text-[#111111] font-medium">Gift cards</span>
        </nav>

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Thoughtful gifting
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Gift <span className="italic font-normal">cards</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-115">
              Let them pick what they love—delivered instantly by email or sent
              as a tactile printed card in our signature sleeve.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Browse products
          </Link>
        </div>

        {/* Main Grid: Live Card Preview + Configurator Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16">
          {/* Left: Live Card Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
            <div
              className="relative w-full aspect-[1.58/1] rounded-[28px] p-7 sm:p-10 flex flex-col justify-between overflow-hidden shadow-sm transition-colors duration-300"
              style={{
                backgroundColor: selectedDesign.bg,
                color: selectedDesign.fg,
                border: `1px solid ${selectedDesign.border}`,
              }}
            >
              {/* Decorative circles */}
              <div
                className="absolute -right-12 -top-12 w-48 h-48 rounded-full opacity-15 pointer-events-none"
                style={{ backgroundColor: selectedDesign.accent }}
              />
              <div
                className="absolute right-10 bottom-12 w-24 h-24 rounded-full opacity-10 pointer-events-none"
                style={{ backgroundColor: selectedDesign.accent }}
              />

              {/* Top Row */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="font-serif font-normal text-3xl sm:text-4xl tracking-tight leading-none block">
                    lumé
                  </span>
                  <span
                    className="block text-[10px] font-semibold uppercase tracking-[0.18em] mt-2"
                    style={{ color: selectedDesign.muted }}
                  >
                    {deliveryMethod === "email"
                      ? "Digital gift card"
                      : "Printed gift card"}
                  </span>
                </div>

                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full shrink-0"
                  style={{
                    backgroundColor: selectedDesign.accent,
                    color: selectedDesign.accentText,
                  }}
                >
                  {selectedDesign.name}
                </span>
              </div>

              {/* Center: Optional Recipient + Note */}
              <div className="relative z-10 my-4 min-h-13.5 flex flex-col justify-center">
                {recipientName.trim() ? (
                  <p className="text-xs sm:text-sm font-medium">
                    For {recipientName.trim()}
                    {senderName.trim() ? ` · From ${senderName.trim()}` : ""}
                  </p>
                ) : (
                  <p
                    className="text-xs sm:text-sm"
                    style={{ color: selectedDesign.muted }}
                  >
                    {senderName.trim()
                      ? `From ${senderName.trim()}`
                      : "A little something for your everyday favorites"}
                  </p>
                )}

                {message.trim() && (
                  <p
                    className="text-xs italic mt-1.5 line-clamp-2 max-w-105"
                    style={{ color: selectedDesign.muted }}
                  >
                    &ldquo;{message.trim()}&rdquo;
                  </p>
                )}
              </div>

              {/* Bottom Row: Amount + Meta */}
              <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                  <span
                    className="block text-[10px] uppercase tracking-[0.14em]"
                    style={{ color: selectedDesign.muted }}
                  >
                    Card value
                  </span>
                  <span className="font-serif font-normal text-4xl sm:text-5xl leading-none tabular-nums">
                    {effectiveAmount > 0 ? formatMoney(effectiveAmount) : "$0"}
                  </span>
                </div>

                <span
                  className="text-[11px] font-medium"
                  style={{ color: selectedDesign.muted }}
                >
                  No expiration &middot; Online
                </span>
              </div>
            </div>

            {/* Design Swatches */}
            <div className="bg-white rounded-[22px] p-5 border border-black/5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#111111]">
                Card style: <span className="font-normal text-[#767676]">{selectedDesign.name}</span>
              </span>
              <div className="flex items-center gap-2.5">
                {CARD_DESIGNS.map((design) => {
                  const active = design.id === selectedDesign.id;
                  return (
                    <button
                      key={design.id}
                      type="button"
                      aria-label={`Choose ${design.name} design`}
                      aria-pressed={active}
                      onClick={() => setSelectedDesignId(design.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                        active
                          ? "border-[#111111] bg-[#FAF9F6] text-[#111111]"
                          : "border-black/10 text-[#555555] hover:bg-[#FAF9F6]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: design.bg }}
                      />
                      <span>{design.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Configurator Form */}
          <form
            onSubmit={handleAddToCart}
            className="lg:col-span-6 bg-white rounded-[28px] p-6 sm:p-8 border border-black/5 space-y-6"
          >
            {/* Delivery Type */}
            <div>
              <p className="text-xs font-semibold text-[#111111] mb-2.5">
                1. Delivery method
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDeliveryMethod("email");
                    setFormError("");
                  }}
                  className={`py-3 px-4 rounded-2xl text-left border transition cursor-pointer ${
                    deliveryMethod === "email"
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-[#FAF9F6] text-[#111111] border-black/10 hover:bg-[#F4F1EB]"
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-semibold">
                    E-gift card
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      deliveryMethod === "email"
                        ? "text-white/75"
                        : "text-[#767676]"
                    }`}
                  >
                    Instant or scheduled email
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDeliveryMethod("physical");
                    setFormError("");
                  }}
                  className={`py-3 px-4 rounded-2xl text-left border transition cursor-pointer ${
                    deliveryMethod === "physical"
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-[#FAF9F6] text-[#111111] border-black/10 hover:bg-[#F4F1EB]"
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-semibold">
                    Printed card
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      deliveryMethod === "physical"
                        ? "text-white/75"
                        : "text-[#767676]"
                    }`}
                  >
                    Mailed in linen sleeve
                  </span>
                </button>
              </div>
            </div>

            {/* Amount Selector */}
            <div>
              <p className="text-xs font-semibold text-[#111111] mb-2.5">
                2. Select amount
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                {PRESET_AMOUNTS.map((amount) => {
                  const active = !isCustomAmount && selectedPreset === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => {
                        setIsCustomAmount(false);
                        setSelectedPreset(amount);
                        setFormError("");
                      }}
                      className={`h-10 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                        active
                          ? "bg-[#111111] text-white border-[#111111]"
                          : "bg-white text-[#111111] border-black/10 hover:bg-[#FAF9F6]"
                      }`}
                    >
                      ${amount}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomAmount(true);
                    setFormError("");
                  }}
                  className={`px-4 h-10 rounded-full text-xs font-medium border transition cursor-pointer shrink-0 ${
                    isCustomAmount
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-[#FAF9F6] text-[#111111] border-black/10 hover:bg-[#F4F1EB]"
                  }`}
                >
                  Custom
                </button>

                {isCustomAmount && (
                  <div className="flex-1 flex items-center bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 h-10 focus-within:border-[#111111]">
                    <span className="text-xs text-[#767676] mr-1.5">$</span>
                    <input
                      type="number"
                      min={MIN_AMOUNT}
                      max={MAX_AMOUNT}
                      step="1"
                      value={customAmountInput}
                      onChange={(e) => {
                        setCustomAmountInput(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder={`${MIN_AMOUNT} – ${MAX_AMOUNT}`}
                      aria-label="Custom gift card amount"
                      className="w-full bg-transparent text-xs sm:text-sm outline-none"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Recipient Details */}
            <div className="space-y-3.5">
              <p className="text-xs font-semibold text-[#111111]">
                3. Recipient details
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="gift-recipient-name"
                    className="block text-[11px] text-[#767676] mb-1.5"
                  >
                    Recipient name
                  </label>
                  <input
                    id="gift-recipient-name"
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Nadia Rahman"
                    className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gift-sender-name"
                    className="block text-[11px] text-[#767676] mb-1.5"
                  >
                    From
                  </label>
                  <input
                    id="gift-sender-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              {deliveryMethod === "email" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="gift-recipient-email"
                      className="block text-[11px] text-[#767676] mb-1.5"
                    >
                      Recipient email <span className="text-[#E25555]">*</span>
                    </label>
                    <input
                      id="gift-recipient-email"
                      type="email"
                      required
                      value={recipientEmail}
                      onChange={(e) => {
                        setRecipientEmail(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="name@example.com"
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-send-date"
                      className="block text-[11px] text-[#767676] mb-1.5"
                    >
                      Delivery date (optional)
                    </label>
                    <input
                      id="gift-send-date"
                      type="date"
                      min={minDate}
                      value={sendDate}
                      onChange={(e) => setSendDate(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between text-[11px] text-[#767676] mb-1.5">
                  <label htmlFor="gift-message">Personal note (optional)</label>
                  <span>
                    {message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="gift-message"
                  rows={3}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a short note to accompany your gift..."
                  className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs text-[#E25555] font-medium">{formError}</p>
            )}

            {/* Confirmation Banner */}
            {addedFeedback && (
              <div className="bg-[#C8F542]/40 border border-[#111111]/10 text-[#111111] rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
                <span>&#10003; Gift card added to your bag.</span>
                <Link
                  href="/cart"
                  className="underline underline-offset-2 font-semibold whitespace-nowrap hover:opacity-80"
                >
                  View bag
                </Link>
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center bg-[#FAF9F6] border border-black/10 rounded-full p-1 h-12">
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
                  type="submit"
                  className="flex-1 h-12 bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium rounded-full transition cursor-pointer"
                >
                  {effectiveAmount > 0
                    ? `Add to bag — ${formatMoney(effectiveAmount * qty)}`
                    : "Add to bag"}
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold rounded-full transition cursor-pointer"
              >
                Buy now &amp; checkout
              </button>
            </div>
          </form>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="font-serif font-normal text-[36px] sm:text-[44px] leading-none tracking-tight text-[#111111] mb-8">
            How it <span className="italic font-normal">works</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] text-xs font-semibold mb-4">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#555555]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Gift Card FAQ */}
        <div className="bg-white rounded-[28px] p-6 sm:p-10 border border-black/5">
          <h2 className="font-serif font-normal text-[32px] sm:text-[40px] leading-none tracking-tight text-[#111111] mb-6">
            Common <span className="italic font-normal">questions</span>
          </h2>
          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.key;
              return (
                <div key={item.key} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? "" : item.key)}
                    className="w-full flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-[#111111] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span className="text-base font-normal shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs sm:text-[13px] text-[#555555] leading-relaxed max-w-170">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
