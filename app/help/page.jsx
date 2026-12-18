"use client";

import { useState } from "react";
import Link from "next/link";

const quickTopics = [
  {
    title: "Track order",
    description: "Check real-time shipment progress and estimated arrival.",
    href: "/track-order",
    cta: "Track a package",
    icon: "package",
  },
  {
    title: "Shipping & delivery",
    description: "Free standard shipping over $150 and express options.",
    href: "/shipping",
    cta: "Delivery info",
    icon: "truck",
  },
  {
    title: "Returns & exchanges",
    description: "Free 30-day returns with simple drop-off or pickup.",
    href: "/returns",
    cta: "Return policy",
    icon: "rotate",
  },
  {
    title: "Size guide",
    description: "Measurements for bags, footwear, apparel, and watches.",
    href: "/size-guide",
    cta: "View measurements",
    icon: "ruler",
  },
];

const faqCategories = ["All", "Orders", "Shipping", "Returns", "Payments", "Care"];

const faqItems = [
  {
    id: "track-order",
    category: "Orders",
    question: "How do I track my lumé order?",
    answer:
      "Once your order ships, we send a tracking link to your email. You can also enter your order number and email anytime on the Order tracking page.",
    link: { label: "Go to Order tracking", href: "/track-order" },
  },
  {
    id: "change-order",
    category: "Orders",
    question: "Can I edit or cancel an order after placing it?",
    answer:
      "Orders typically enter processing quickly. Reach out to hello@lume.store within an hour of checkout and our team will do their best to adjust or cancel it before dispatch.",
  },
  {
    id: "free-shipping",
    category: "Shipping",
    question: "How do I qualify for free shipping?",
    answer:
      "Standard shipping is free on all orders of $150 or more. Express 2-day delivery is also available at checkout if you need your pieces sooner.",
    link: { label: "Read shipping details", href: "/shipping" },
  },
  {
    id: "delivery-time",
    category: "Shipping",
    question: "How long does standard delivery take?",
    answer:
      "Standard orders usually arrive within 5 business days (excluding weekends and holidays). Each product page shows a live estimated delivery date before you add to bag.",
  },
  {
    id: "returns-window",
    category: "Returns",
    question: "What is your return and exchange policy?",
    answer:
      "You can return or exchange unworn, unused items in their original packaging within 30 days of delivery at no extra cost. Exchanges for another size or color are shipped once your return is scanned.",
    link: { label: "View return policy", href: "/returns" },
  },
  {
    id: "refund-time",
    category: "Returns",
    question: "How long do refunds take to arrive?",
    answer:
      "After your return reaches our studio and passes inspection, refunds are issued to your original payment method. Depending on your bank, funds generally appear within 5–7 business days.",
  },
  {
    id: "payment-methods",
    category: "Payments",
    question: "Which payment methods do you accept?",
    answer:
      "We accept VISA, Mastercard, Amex, Apple Pay, Google Pay, and PayPal. Gift cards can also be purchased directly in our store.",
  },
  {
    id: "promo-code",
    category: "Payments",
    question: "How do I use my 15% welcome code (LUME15)?",
    answer:
      "Subscribing to the lumé newsletter in the footer automatically applies code LUME15 to your bag, or you can enter it manually inside your shopping bag before checkout.",
  },
  {
    id: "gift-cards",
    category: "Payments",
    question: "Do lumé gift cards expire?",
    answer:
      "No. Digital and printed lumé gift cards carry no expiration date or maintenance fees and can be redeemed across our online catalog.",
    link: { label: "Configure a gift card", href: "/gift-cards" },
  },
  {
    id: "warranty-care",
    category: "Care",
    question: "Do products include a warranty or care guidance?",
    answer:
      "Every lumé item includes a 2-year warranty covering manufacturing defects. For everyday care, wipe surfaces gently with a soft, dry cloth and store away from direct sunlight or excess moisture.",
  },
];

function TopicIcon({ name }) {
  if (name === "package") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16.5 9.4l-9-5.19" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    );
  }
  if (name === "truck") {
    return (
      <svg
        width="18"
        height="18"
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
    );
  }
  if (name === "rotate") {
    return (
      <svg
        width="18"
        height="18"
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
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z" />
      <path d="m14.5 12.5 2-2" />
      <path d="m11.5 9.5 2-2" />
      <path d="m8.5 6.5 2-2" />
      <path d="m17.5 15.5 2-2" />
    </svg>
  );
}

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaqId, setOpenFaqId] = useState(faqItems[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = faqItems.filter((item) => {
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

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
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
          <span className="text-[#111111] font-medium">Help</span>
        </nav>

        {/* Hero Heading & Search */}
        <div className="bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                Customer care
              </span>
              <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-3">
                How can we <span className="italic font-normal">help</span>?
              </h1>
              <p className="text-xs sm:text-sm text-[#767676] max-w-115">
                Quick answers on orders, $150+ free shipping, 30-day returns,
                and product care—all in one place.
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
                  placeholder="Search shipping, returns, promo code..."
                  aria-label="Search help articles"
                  className="w-full bg-transparent outline-none text-xs sm:text-sm text-[#111111] placeholder:text-[#767676]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="text-xs text-[#767676] hover:text-[#111111] transition cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Topic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {quickTopics.map((topic) => (
            <Link
              key={topic.title}
              href={topic.href}
              className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition flex flex-col"
            >
              <span className="w-10 h-10 rounded-full bg-[#F4F1EB] text-[#111111] flex items-center justify-center mb-4 group-hover:bg-[#C8F542] transition">
                <TopicIcon name={topic.icon} />
              </span>
              <h2 className="text-base font-semibold text-[#111111] mb-1.5">
                {topic.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed mb-5">
                {topic.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                <span>{topic.cta}</span>
                <span className="transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-14">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="font-serif font-normal text-[36px] sm:text-[42px] leading-[1.04] tracking-tight text-[#111111] mb-2">
                Common <span className="italic font-normal">answers</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#767676] leading-relaxed">
                Filter by topic or browse our most asked questions below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {faqCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "bg-white text-[#111111] border border-black/10 hover:bg-[#F4F2ED]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8">
            {filteredFaqs.length === 0 ? (
              <div className="py-10 text-center">
                <h3 className="font-serif font-normal text-2xl text-[#111111] mb-2">
                  No matching answers
                </h3>
                <p className="text-xs sm:text-sm text-[#767676] mb-5">
                  Try another keyword or clear your active filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer"
                >
                  Show all questions
                </button>
              </div>
            ) : (
              <div className="divide-y divide-black/10">
                {filteredFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                        className="w-full flex items-start justify-between gap-4 text-left cursor-pointer"
                      >
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#767676] mb-1">
                            {item.category}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-[#111111]">
                            {item.question}
                          </span>
                        </div>
                        <span className="text-lg leading-none font-normal text-[#111111] shrink-0 pt-3">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-2.5 pr-6 space-y-2.5">
                          <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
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
        </div>

        {/* Direct Support Card */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-125">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Still need a hand?
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Talk to our <span className="italic font-normal">care team</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Available Mon&ndash;Sun, 8am&ndash;10pm. We usually reply to email
              inquiries within one business day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:hello@lume.store"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              hello@lume.store
            </a>
            <a
              href="tel:+15550142026"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              +1 (555) 014-2026
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center text-xs sm:text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 px-2 py-2 transition"
            >
              Contact form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}