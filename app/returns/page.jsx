"use client";

import { useState } from "react";
import Link from "next/link";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const returnSteps = [
  {
    step: "01",
    title: "Start your request",
    body: "Enter your order number, email, and whether you want a refund or a size/color exchange.",
  },
  {
    step: "02",
    title: "Drop off or schedule pickup",
    body: "Pack unworn items in original packaging and pick a free drop-off point or home pickup.",
  },
  {
    step: "03",
    title: "Refund or exchange sent",
    body: "Exchanges dispatch after your return is scanned; refunds typically reach your bank in 5–7 business days.",
  },
];

const returnReasons = [
  "Size didn't fit",
  "Changed my mind",
  "Color looked different in person",
  "Item arrived damaged",
  "Received wrong item",
];

const faqItems = [
  {
    id: "window",
    question: "How long do I have to return an order?",
    answer:
      "You have 30 days from the delivery date to initiate a return or exchange on eligible items.",
  },
  {
    id: "cost",
    question: "Is there a fee for returns or exchanges?",
    answer:
      "No, standard return drop-off and scheduled home pickup within the 30-day window are free.",
  },
  {
    id: "exchange-timing",
    question: "How quickly do exchanges ship?",
    answer:
      "Once your return parcel is scanned by the carrier, your replacement size or color is queued for dispatch (subject to stock availability).",
  },
  {
    id: "warranty",
    question: "What if an item develops a defect later?",
    answer:
      "Every lumé item includes a 2-year warranty covering manufacturing defects. Email hello@lume.store with your order number and photos for assistance.",
  },
];

function normalizeOrderId(raw) {
  return raw.trim().replace(/^#/, "").toUpperCase();
}

export default function ReturnsPage() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [requestType, setRequestType] = useState("refund");
  const [returnMethod, setReturnMethod] = useState("dropoff");
  const [reason, setReason] = useState(returnReasons[0]);
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const [openFaqId, setOpenFaqId] = useState(faqItems[0].id);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanId = normalizeOrderId(orderId);
    const cleanEmail = email.trim();

    if (!cleanId) {
      setFormError("Please enter your order number (for example, LUME-2041).");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError("Please enter a valid email address used at checkout.");
      return;
    }

    setFormError("");
    const suffix = String(Date.now()).slice(-4);
    setSubmitted({
      referenceId: `RET-${cleanId.replace(/[^A-Z0-9]/g, "").slice(-4) || "0000"}-${suffix}`,
      orderId: cleanId,
      email: cleanEmail,
      requestType,
      returnMethod,
      reason,
      note: note.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setOrderId("");
    setEmail("");
    setNote("");
    setFormError("");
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
          <Link href="/help" className="hover:text-[#111111] transition">
            Help
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">
            Returns &amp; exchanges
          </span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Hassle-free policy
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Returns &amp;{" "}
              <span className="italic font-normal">exchanges</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-125">
              Free 30-day returns with easy drop-off or scheduled home pickup,
              so trying something new feels relaxed.
            </p>
          </div>

          <Link
            href="/help"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Help center
          </Link>
        </div>

        {/* 3-Step Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {returnSteps.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] text-xs font-semibold mb-4">
                {item.step}
              </span>
              <h2 className="text-base font-semibold text-[#111111] mb-2">
                {item.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Main Grid: Return Starter Form + Eligibility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left: Form / Confirmation */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="font-serif font-normal text-3xl text-[#111111]">
                Start a <span className="italic font-normal">return</span>
              </h2>
              <span className="bg-[#F4F1EB] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full">
                Demo preview
              </span>
            </div>

            {submitted ? (
              <div className="bg-[#FAF9F6] rounded-[22px] border border-black/5 p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#C8F542] text-[#111111] text-sm font-bold flex items-center justify-center shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      Return request drafted ({submitted.referenceId})
                    </p>
                    <p className="text-xs text-[#767676]">
                      Demo mode — no return email has been sent yet.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-black/10">
                  <div>
                    <dt className="text-[#767676]">Order number</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5 tabular-nums">
                      {submitted.orderId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#767676]">Email</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5 break-all">
                      {submitted.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#767676]">Request type</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5 capitalize">
                      {submitted.requestType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#767676]">Hand-off method</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5">
                      {submitted.returnMethod === "dropoff"
                        ? "Free drop-off point"
                        : "Scheduled home pickup"}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#767676]">Reason</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5">
                      {submitted.reason}
                    </dd>
                  </div>
                  {submitted.note && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#767676]">Notes</dt>
                      <dd className="text-[#444444] mt-0.5">{submitted.note}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer"
                  >
                    Start another request
                  </button>
                  <Link
                    href="/track-order"
                    className="text-xs sm:text-sm font-medium text-[#111111] underline underline-offset-2 hover:opacity-75 transition"
                  >
                    Track an order
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-[#767676] leading-relaxed">
                  Backend return sync isn&apos;t connected yet. Submit this form
                  to preview your return summary and reference ID.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="return-order-id"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Order number
                    </label>
                    <input
                      id="return-order-id"
                      type="text"
                      value={orderId}
                      onChange={(e) => {
                        setOrderId(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="e.g. LUME-2041"
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="return-email"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="return-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="you@example.com"
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                    />
                  </div>
                </div>

                {/* Request Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#111111] mb-1.5">
                      What would you like?
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "refund", label: "Refund" },
                        { id: "exchange", label: "Exchange" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setRequestType(opt.id)}
                          className={`h-10 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                            requestType === opt.id
                              ? "bg-[#111111] text-white border-[#111111]"
                              : "bg-[#FAF9F6] text-[#111111] border-black/10 hover:bg-[#F4F1EB]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#111111] mb-1.5">
                      Return method
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "dropoff", label: "Drop-off" },
                        { id: "pickup", label: "Home pickup" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setReturnMethod(opt.id)}
                          className={`h-10 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                            returnMethod === opt.id
                              ? "bg-[#111111] text-white border-[#111111]"
                              : "bg-[#FAF9F6] text-[#111111] border-black/10 hover:bg-[#F4F1EB]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="return-reason"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Reason
                  </label>
                  <select
                    id="return-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  >
                    {returnReasons.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="return-note"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Additional note (optional)
                  </label>
                  <textarea
                    id="return-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Preferred exchange size, color, or pickup details..."
                    className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#E25555]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-7 py-3 rounded-full transition cursor-pointer"
                >
                  Preview return request
                </button>
              </form>
            )}
          </div>

          {/* Right: Eligibility Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-7">
              <h2 className="text-base font-semibold text-[#111111] mb-4">
                What&apos;s eligible
              </h2>
              <ul className="space-y-3 text-xs sm:text-[13px] text-[#555555]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#111111] font-bold shrink-0">
                    &#10003;
                  </span>
                  <span>Unworn, unused items returned within 30 days.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#111111] font-bold shrink-0">
                    &#10003;
                  </span>
                  <span>Original tags, dust bags, and protective packaging included.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#111111] font-bold shrink-0">
                    &#10003;
                  </span>
                  <span>Defective items covered under the 2-year lumé warranty.</span>
                </li>
              </ul>

              <div className="border-t border-black/10 mt-5 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#767676] mb-3">
                  Exceptions
                </h3>
                <ul className="space-y-2 text-xs text-[#555555]">
                  <li>&middot; Digital &amp; printed gift cards are non-refundable.</li>
                  <li>&middot; Items showing visible wear or missing parts may not qualify.</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#111111] text-white rounded-3xl p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-1.5">
                Refund timing
              </p>
              <p className="font-serif font-normal text-2xl leading-snug mb-2">
                5&ndash;7 business days
              </p>
              <p className="text-xs text-white/65 leading-relaxed">
                After your return arrives at our studio and passes inspection,
                refunds go back to your original payment method.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 mb-10">
          <h2 className="font-serif font-normal text-[32px] sm:text-[38px] leading-none tracking-tight text-[#111111] mb-6">
            Return <span className="italic font-normal">questions</span>
          </h2>
          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {faqItems.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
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

        {/* Bottom Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/shipping"
            className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition"
          >
            <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
              Shipping &amp; delivery
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Standard 5-business-day delivery and express 2-day options.
            </p>
          </Link>

          <Link
            href="/size-guide"
            className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition"
          >
            <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
              Size guide
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Compare bag, footwear, apparel, and watch dimensions before exchanging.
            </p>
          </Link>

          <Link
            href="/contact"
            className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition"
          >
            <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
              Need assistance?
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Contact hello@lume.store for help with damaged or delayed items.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
