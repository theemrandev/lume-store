"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FREE_SHIPPING_THRESHOLD = 150;

function pickProduct(index) {
  return products[index] || products[0] || null;
}

function getSampleOrders() {
  const first = pickProduct(0);
  const second = pickProduct(1);
  const third = pickProduct(2);

  return [
    {
      id: "LUME-2048",
      email: "alex@example.com",
      status: "In transit",
      statusTone: "lime",
      carrier: "DHL Express",
      trackingNumber: "LM204819204DK",
      orderDate: "Dec 15, 2026",
      estimateLabel: "Estimated delivery",
      estimateDate: "Tue, Dec 22, 2026",
      destination: "Austin, TX",
      currentStep: 2,
      steps: [
        {
          title: "Order placed",
          date: "Dec 15 · 10:18 AM",
          detail: "We received your order and sent a confirmation email.",
        },
        {
          title: "Packed at studio",
          date: "Dec 16 · 2:45 PM",
          detail: "Quality checked and wrapped in protective tissue.",
        },
        {
          title: "In transit",
          date: "Dec 18 · 7:10 AM",
          detail: "Departed regional sorting facility toward Austin, TX.",
        },
        {
          title: "Out for delivery",
          date: "Upcoming",
          detail: "Your courier will notify you on the morning of arrival.",
        },
        {
          title: "Delivered",
          date: "Est. Dec 22",
          detail: "Handed to recipient or placed in a safe spot.",
        },
      ],
      items: [
        first && { product: first, qty: 1, variant: first.colors?.[0]?.name || "Standard" },
        second && { product: second, qty: 1, variant: second.colors?.[0]?.name || "Standard" },
      ].filter(Boolean),
    },
    {
      id: "LUME-2041",
      email: "maya@example.com",
      status: "Delivered",
      statusTone: "dark",
      carrier: "UPS Standard",
      trackingNumber: "LM204188310US",
      orderDate: "Dec 7, 2026",
      estimateLabel: "Delivered on",
      estimateDate: "Fri, Dec 11, 2026",
      destination: "Brooklyn, NY",
      currentStep: 4,
      steps: [
        {
          title: "Order placed",
          date: "Dec 7 · 4:05 PM",
          detail: "Order confirmed and queued for fulfillment.",
        },
        {
          title: "Packed at studio",
          date: "Dec 8 · 9:30 AM",
          detail: "Dispatched from warehouse with tracking activated.",
        },
        {
          title: "In transit",
          date: "Dec 9 · 6:20 PM",
          detail: "Arrived at New York distribution hub.",
        },
        {
          title: "Out for delivery",
          date: "Dec 11 · 8:15 AM",
          detail: "Loaded onto local delivery vehicle.",
        },
        {
          title: "Delivered",
          date: "Dec 11 · 1:42 PM",
          detail: "Left at front porch. Signed by M. Lin.",
        },
      ],
      items: [
        third && { product: third, qty: 1, variant: third.colors?.[0]?.name || "Standard" },
      ].filter(Boolean),
    },
    {
      id: "LUME-2055",
      email: "sam@example.com",
      status: "Processing",
      statusTone: "neutral",
      carrier: "Standard Shipping",
      trackingNumber: "Pending dispatch",
      orderDate: "Dec 18, 2026",
      estimateLabel: "Estimated delivery",
      estimateDate: "Fri, Dec 25, 2026",
      destination: "Chicago, IL",
      currentStep: 0,
      steps: [
        {
          title: "Order placed",
          date: "Dec 18 · 11:02 AM",
          detail: "Payment verified and confirmation sent.",
        },
        {
          title: "Packed at studio",
          date: "In progress",
          detail: "Our team is preparing your items for shipment.",
        },
        {
          title: "In transit",
          date: "Upcoming",
          detail: "Tracking updates will appear once picked up.",
        },
        {
          title: "Out for delivery",
          date: "Upcoming",
          detail: "We will email you when your package is nearby.",
        },
        {
          title: "Delivered",
          date: "Est. Dec 25",
          detail: "Standard 5-business-day delivery window.",
        },
      ],
      items: [
        first && { product: first, qty: 2, variant: first.colors?.[0]?.name || "Standard" },
      ].filter(Boolean),
    },
  ];
}

const SAMPLE_ORDERS = getSampleOrders();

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

function normalizeOrderId(raw) {
  return raw.trim().replace(/^#/, "").toUpperCase();
}

export default function TrackOrderPage() {
  const [orderInput, setOrderInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [formError, setFormError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [matchedOrder, setMatchedOrder] = useState(null);
  const [notFoundInfo, setNotFoundInfo] = useState(null);
  const [copyStatus, setCopyStatus] = useState(""); // "" | "copied" | "error"
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const showCopyStatus = (status) => {
    setCopyStatus(status);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopyStatus(""), 1800);
  };

  const runLookup = (rawOrderId, rawEmail) => {
    const cleanId = normalizeOrderId(rawOrderId);
    const cleanEmail = rawEmail.trim().toLowerCase();

    if (!cleanId) {
      setFormError("Please enter your order number.");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError("Please enter a valid email address used at checkout.");
      return;
    }

    setFormError("");
    setHasSearched(true);
    setCopyStatus("");

    const byId = SAMPLE_ORDERS.find((order) => order.id === cleanId);
    if (!byId) {
      setMatchedOrder(null);
      setNotFoundInfo({
        reason: "missing",
        orderId: cleanId,
      });
      return;
    }

    if (byId.email.toLowerCase() !== cleanEmail) {
      setMatchedOrder(null);
      setNotFoundInfo({
        reason: "email",
        orderId: cleanId,
        hintEmail: byId.email,
      });
      return;
    }

    setNotFoundInfo(null);
    setMatchedOrder(byId);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runLookup(orderInput, emailInput);
  };

  const handleTrySample = (order) => {
    setOrderInput(order.id);
    setEmailInput(order.email);
    runLookup(order.id, order.email);
  };

  const handleCopyTracking = async (trackingNumber) => {
    let copied = false;

    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(trackingNumber);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      copied = copyWithFallback(trackingNumber);
    }

    if (copied) {
      showCopyStatus("copied");
    } else {
      showCopyStatus("error");
      window.prompt("Copy tracking number:", trackingNumber);
    }
  };

  const activeSubtotal = matchedOrder
    ? matchedOrder.items.reduce(
        (sum, entry) => sum + (entry.product?.price || 0) * entry.qty,
        0
      )
    : 0;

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
          <span className="text-[#111111] font-medium">Track order</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Order status
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Track your <span className="italic font-normal">order</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-120">
              Enter the order number and email from your confirmation message to
              follow every step from our studio to your door.
            </p>
          </div>

          <Link
            href="/help"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Help center
          </Link>
        </div>

        {/* Lookup Form + Demo Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="track-order-id"
                  className="block text-xs font-semibold text-[#111111] mb-1.5"
                >
                  Order number
                </label>
                <input
                  id="track-order-id"
                  type="text"
                  value={orderInput}
                  onChange={(e) => {
                    setOrderInput(e.target.value);
                    if (formError) setFormError("");
                  }}
                  placeholder="e.g. LUME-2048"
                  className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-3 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="track-order-email"
                  className="block text-xs font-semibold text-[#111111] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="track-order-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (formError) setFormError("");
                  }}
                  placeholder="you@example.com"
                  className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-3 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#E25555]">{formError}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-7 py-3 rounded-full transition cursor-pointer"
              >
                Track package
              </button>

              <p className="text-[11px] text-[#767676]">
                Find your order ID in your confirmation email.
              </p>
            </div>
          </form>

          {/* Sample Demo Orders Panel */}
          <div className="lg:col-span-5 bg-white rounded-[28px] border border-black/5 p-6 sm:p-7">
            <span className="inline-block bg-[#F4F1EB] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full mb-3">
              Demo preview
            </span>
            <h2 className="text-sm font-semibold text-[#111111] mb-1.5">
              Try a sample order
            </h2>
            <p className="text-xs text-[#767676] leading-relaxed mb-4">
              Backend order sync isn&apos;t connected yet. Click any sample below
              to preview how each delivery status looks.
            </p>

            <div className="space-y-2.5">
              {SAMPLE_ORDERS.map((order) => {
                const isSelected = matchedOrder?.id === order.id;
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => handleTrySample(order)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-left transition cursor-pointer ${
                      isSelected
                        ? "bg-[#111111] text-white border-[#111111]"
                        : "bg-[#FAF9F6] text-[#111111] border-black/10 hover:bg-[#F4F1EB]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold tabular-nums">
                        {order.id}
                      </span>
                      <span
                        className={`block text-[11px] truncate ${
                          isSelected ? "text-white/70" : "text-[#767676]"
                        }`}
                      >
                        {order.email}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-[#C8F542] text-[#111111]"
                          : "bg-white text-[#111111] border border-black/10"
                      }`}
                    >
                      {order.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Not Found State */}
        {hasSearched && notFoundInfo && (
          <div className="bg-white rounded-[28px] border border-black/5 p-8 sm:p-10 text-center mb-10">
            <h2 className="font-serif font-normal text-3xl text-[#111111] mb-2">
              {notFoundInfo.reason === "email"
                ? "Email didn’t match that order"
                : `No record for ${notFoundInfo.orderId}`}
            </h2>
            <p className="text-xs sm:text-sm text-[#767676] max-w-115 mx-auto mb-6">
              {notFoundInfo.reason === "email"
                ? `Please check the email address entered for ${notFoundInfo.orderId}. (For this demo order, try ${notFoundInfo.hintEmail}.)`
                : "Double-check your order number and email address, or pick one of the demo orders above to preview live tracking."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition"
              >
                Contact support
              </Link>
              <Link
                href="/help"
                className="bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition"
              >
                Visit help center
              </Link>
            </div>
          </div>
        )}

        {/* Matched Order Tracking Result */}
        {matchedOrder && (
          <div className="space-y-6 mb-12">
            {/* Order Summary Banner */}
            <div className="bg-[#111111] text-white rounded-[28px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full ${
                      matchedOrder.statusTone === "lime"
                        ? "bg-[#C8F542] text-[#111111]"
                        : matchedOrder.statusTone === "dark"
                        ? "bg-white text-[#111111]"
                        : "bg-white/15 text-white"
                    }`}
                  >
                    {matchedOrder.status}
                  </span>
                  <span className="text-xs text-white/60 tabular-nums">
                    Order #{matchedOrder.id} &middot; Placed{" "}
                    {matchedOrder.orderDate}
                  </span>
                </div>

                <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight">
                  {matchedOrder.estimateLabel}:{" "}
                  <span className="italic font-normal text-[#C8F542]">
                    {matchedOrder.estimateDate}
                  </span>
                </h2>
              </div>

              <div className="bg-[#1C1C1C] border border-white/10 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                    {matchedOrder.carrier}
                  </span>
                  <span className="block text-sm font-semibold text-white tabular-nums mt-0.5">
                    {matchedOrder.trackingNumber}
                  </span>
                </div>

                {matchedOrder.trackingNumber !== "Pending dispatch" && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyTracking(matchedOrder.trackingNumber)
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer shrink-0 ${
                      copyStatus === "error"
                        ? "bg-[#E25555]/20 text-[#F27979]"
                        : "bg-white/10 hover:bg-white/20 text-[#C8F542]"
                    }`}
                  >
                    {copyStatus === "copied"
                      ? "Copied!"
                      : copyStatus === "error"
                      ? "Copy failed"
                      : "Copy ID"}
                  </button>
                )}
              </div>
            </div>

            {/* Timeline + Items Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Vertical Timeline */}
              <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8">
                <h3 className="text-sm font-semibold text-[#111111] mb-6">
                  Shipment progress
                </h3>

                <ol className="space-y-6">
                  {matchedOrder.steps.map((step, idx) => {
                    const isCompleted = idx < matchedOrder.currentStep;
                    const isCurrent = idx === matchedOrder.currentStep;
                    const isLast = idx === matchedOrder.steps.length - 1;

                    return (
                      <li key={step.title} className="relative flex gap-4">
                        {/* Vertical Connector Line */}
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className={`absolute left-3.25 top-7 -bottom-6 w-0.5 ${
                              isCompleted ? "bg-[#111111]" : "bg-black/10"
                            }`}
                          />
                        )}

                        {/* Step Dot */}
                        <span
                          className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-2 text-[11px] font-semibold ${
                            isCompleted
                              ? "bg-[#111111] border-[#111111] text-white"
                              : isCurrent
                              ? "bg-[#C8F542] border-[#111111] text-[#111111]"
                              : "bg-white border-black/15 text-[#767676]"
                          }`}
                        >
                          {isCompleted ? "✓" : idx + 1}
                        </span>

                        <div className="pt-0.5 flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p
                              className={`text-sm font-semibold ${
                                isCompleted || isCurrent
                                  ? "text-[#111111]"
                                  : "text-[#767676]"
                              }`}
                            >
                              {step.title}
                            </p>
                            <span className="text-[11px] text-[#767676]">
                              {step.date}
                            </span>
                          </div>
                          <p className="text-xs text-[#555555] leading-relaxed mt-1">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Order Summary & Items */}
              <div className="lg:col-span-5 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#111111]">
                    Items in this order
                  </h3>
                  <span className="text-xs text-[#767676]">
                    To {matchedOrder.destination}
                  </span>
                </div>

                <div className="divide-y divide-black/10">
                  {matchedOrder.items.map(({ product, qty, variant }) => (
                    <div
                      key={`${matchedOrder.id}-${product.id}`}
                      className="py-3.5 first:pt-0 flex items-center gap-3.5"
                    >
                      <Link
                        href={`/product/${product.id}`}
                        className="w-16 h-16 rounded-2xl overflow-hidden shrink-0"
                        style={{ backgroundColor: product.bg }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${product.id}`}
                          className="text-xs sm:text-sm font-semibold text-[#111111] hover:underline block truncate"
                        >
                          {product.name}
                        </Link>
                        <p className="text-[11px] text-[#767676] mt-0.5">
                          {variant} &middot; Qty {qty}
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-[#111111] shrink-0 tabular-nums">
                        ${(product.price * qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-black/10 pt-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#555555]">
                    <span>Items subtotal</span>
                    <span className="font-semibold text-[#111111] tabular-nums">
                      ${activeSubtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#555555]">
                    <span>Shipping</span>
                    <span className="font-medium text-[#111111]">
                      {activeSubtotal >= FREE_SHIPPING_THRESHOLD
                        ? "Free standard"
                        : "Standard"}
                    </span>
                  </div>
                </div>

                <div className="bg-[#FAF9F6] rounded-2xl p-4 border border-black/5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#555555]">
                    Need to start a return or edit delivery?
                  </span>
                  <Link
                    href="/returns"
                    className="text-xs font-semibold text-[#111111] underline underline-offset-2 hover:opacity-75 transition"
                  >
                    Return policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Links Footer Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/shipping"
            className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition"
          >
            <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
              Shipping &amp; delivery
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Free standard delivery on orders over ${FREE_SHIPPING_THRESHOLD}{" "}
              and express 2-day options.
            </p>
          </Link>

          <Link
            href="/returns"
            className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition"
          >
            <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
              Returns &amp; exchanges
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Free 30-day returns with easy drop-off or scheduled home pickup.
            </p>
          </Link>

          <Link
            href="/contact"
            className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition"
          >
            <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
              Contact support
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Reach us at hello@lume.store or +1 (555) 014-2026, Mon&ndash;Sun.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}