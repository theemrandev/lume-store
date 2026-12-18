"use client";

import { useState } from "react";
import Link from "next/link";

const CATEGORIES = [
  "All",
  "Orders",
  "Shipping",
  "Returns",
  "Payments & Gift Cards",
  "Sizing & Care",
];

const FAQ_ITEMS = [
  {
    id: "order-tracking",
    category: "Orders",
    question: "How do I track my order after checkout?",
    answer:
      "As soon as your order ships, we email you a tracking link. You can also check delivery status anytime using your order number and email on our Order tracking page.",
    link: { label: "Track an order", href: "/track-order" },
  },
  {
    id: "order-edit-cancel",
    category: "Orders",
    question: "Can I change my address or cancel an order?",
    answer:
      "Orders move into packing quickly. If you spot a mistake, email hello@lume.store within an hour of placing the order and our team will try to update or cancel it before dispatch.",
    link: { label: "Contact support", href: "/contact" },
  },
  {
    id: "order-processing",
    category: "Orders",
    question: "How long does it take to pack an order?",
    answer:
      "Business-day orders are typically packed and dispatched within 24 hours. Weekend and holiday orders begin processing on the next business day.",
  },
  {
    id: "free-shipping-threshold",
    category: "Shipping",
    question: "When do I get free shipping?",
    answer:
      "Standard shipping is free on orders with a subtotal of $150 or more. It applies automatically in your shopping bag once your order qualifies.",
    link: { label: "View shipping options", href: "/shipping" },
  },
  {
    id: "shipping-speed",
    category: "Shipping",
    question: "How long does delivery take?",
    answer:
      "Standard orders usually arrive within 5 business days (excluding weekends and holidays). Express 2-day delivery is also available at checkout. Product pages show a live estimated delivery date.",
  },
  {
    id: "international-shipping",
    category: "Shipping",
    question: "Do you ship internationally?",
    answer:
      "Yes, cross-border shipping options, estimated arrival windows, and any applicable duties or taxes are calculated at checkout based on your delivery address.",
  },
  {
    id: "damaged-parcel",
    category: "Shipping",
    question: "What if my parcel arrives damaged or gets delayed?",
    answer:
      "Send us your order number (and photos if an item arrived damaged) at hello@lume.store so our team can investigate with the carrier and arrange a replacement.",
  },
  {
    id: "return-policy",
    category: "Returns",
    question: "What is your return and exchange window?",
    answer:
      "Unworn, unused items in their original packaging can be returned or exchanged free of charge within 30 days of delivery via drop-off or scheduled home pickup.",
    link: { label: "Start a return", href: "/returns" },
  },
  {
    id: "refund-timeline",
    category: "Returns",
    question: "When will I receive my refund?",
    answer:
      "Once your return arrives at our studio and passes inspection, refunds are issued back to your original payment method. Most banks post funds within 5–7 business days.",
  },
  {
    id: "exchange-dispatch",
    category: "Returns",
    question: "How do size or color exchanges work?",
    answer:
      "Choose Exchange when starting a return. As soon as your return parcel is scanned by the carrier, your replacement item is queued for dispatch (subject to stock availability).",
  },
  {
    id: "payment-methods",
    category: "Payments & Gift Cards",
    question: "Which payment methods do you accept?",
    answer:
      "We accept VISA, Mastercard, Amex, Apple Pay, Google Pay, and PayPal.",
  },
  {
    id: "promo-lume15",
    category: "Payments & Gift Cards",
    question: "How do I apply the LUME15 welcome code?",
    answer:
      "Subscribing to the lumé newsletter in the footer automatically applies code LUME15 (15% off) to your bag. You can also copy and enter LUME15 manually inside your bag before checkout.",
  },
  {
    id: "gift-card-expiry",
    category: "Payments & Gift Cards",
    question: "Do lumé gift cards expire or have fees?",
    answer:
      "No. Both e-gift cards and printed cards carry values from $10 to $1,000, have no hidden fees, and never expire. Please note that gift cards are non-refundable.",
    link: { label: "Configure a gift card", href: "/gift-cards" },
  },
  {
    id: "sizing-help",
    category: "Sizing & Care",
    question: "How do I choose the right size?",
    answer:
      "Visit our Size guide for exact dimensions across bags, footwear, apparel, and watches—including a quick cm-to-US/EU footwear finder.",
    link: { label: "Open Size guide", href: "/size-guide" },
  },
  {
    id: "warranty",
    category: "Sizing & Care",
    question: "Are lumé products covered by a warranty?",
    answer:
      "Yes, every lumé item includes a 2-year warranty covering manufacturing defects. Contact hello@lume.store with your order number and photos if an issue turns up.",
  },
  {
    id: "product-care",
    category: "Sizing & Care",
    question: "How should I care for leather, linen, and everyday pieces?",
    answer:
      "Wipe leather and hard surfaces gently with a soft, dry cloth and keep items away from direct sunlight or excess moisture when stored. Stuff bags lightly with tissue so they keep their shape.",
  },
];

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIds, setOpenIds] = useState([FAQ_ITEMS[0].id]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const allVisibleOpen =
    filteredFaqs.length > 0 &&
    filteredFaqs.every((item) => openIds.includes(item.id));

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      const visibleSet = new Set(filteredFaqs.map((item) => item.id));
      setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([
        ...openIds,
        ...filteredFaqs.map((item) => item.id),
      ]);
      setOpenIds(Array.from(merged));
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  const getCategoryCount = (category) =>
    category === "All"
      ? FAQ_ITEMS.length
      : FAQ_ITEMS.filter((item) => item.category === category).length;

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
          <Link href="/help" className="hover:text-[#111111] transition">
            Help
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">FAQ</span>
        </nav>

        {/* Hero Heading & Search */}
        <div className="bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                Frequently asked
              </span>
              <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-3">
                Common <span className="italic font-normal">questions</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#767676] max-w-122.5">
                Straightforward answers about orders, $150+ free shipping,
                30-day returns, gift cards, and care.
              </p>
            </div>

            <div className="w-full lg:max-w-100">
              <div className="flex items-center gap-2.5 bg-[#FAF9F6] border border-black/10 rounded-full px-4 py-3 focus-within:border-[#111111] transition">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#767676"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search refund, LUME15, warranty..."
                  aria-label="Search frequently asked questions"
                  className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#111111] placeholder:text-[#767676]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs text-[#767676] hover:text-[#111111] transition cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Category Pills + Expand/Collapse Control */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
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
                  {category}{" "}
                  <span
                    className={
                      isActive ? "text-white/65 ml-1" : "text-[#767676] ml-1"
                    }
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredFaqs.length > 0 && (
            <button
              type="button"
              onClick={handleToggleAll}
              className="self-start md:self-auto text-xs font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 transition cursor-pointer shrink-0"
            >
              {allVisibleOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>

        {/* FAQ List */}
        <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 mb-12">
          {filteredFaqs.length === 0 ? (
            <div className="py-12 text-center">
              <h2 className="font-serif font-normal text-3xl text-[#111111] mb-2">
                No matching questions
              </h2>
              <p className="text-xs sm:text-sm text-[#767676] mb-5">
                Try another keyword or clear your filters to browse all{" "}
                {FAQ_ITEMS.length} answers.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition cursor-pointer"
              >
                Show all questions
              </button>
            </div>
          ) : (
            <div className="divide-y divide-black/10">
              {filteredFaqs.map((item) => {
                const isOpen = openIds.includes(item.id);
                return (
                  <div key={item.id} className="py-5 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(item.id)}
                      className="w-full flex items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#767676] mb-1">
                          {item.category}
                        </span>
                        <span className="text-sm sm:text-[15px] font-semibold text-[#111111]">
                          {item.question}
                        </span>
                      </div>
                      <span className="text-xl leading-none font-normal text-[#111111] shrink-0 pt-2.5">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 pr-8 space-y-2.5 max-w-190">
                        <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                          {item.answer}
                        </p>
                        {item.link && (
                          <Link
                            href={item.link.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] underline underline-offset-2 hover:opacity-75 transition"
                          >
                            <span>{item.link.label}</span>
                            <span>&rarr;</span>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom CTA Strip */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-125">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Still have a question?
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              We&apos;re here{" "}
              <span className="italic font-normal">every day</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Mon&ndash;Sun &middot; 8am&ndash;10pm &middot; +1 (555) 014-2026
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Contact support
            </Link>
            <Link
              href="/help"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Help center
            </Link>
            <a
              href="mailto:hello@lume.store"
              className="inline-flex items-center justify-center text-xs sm:text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 px-2 py-2 transition"
            >
              hello@lume.store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}