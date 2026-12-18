"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 800;
const SUPPORT_EMAIL = "hello@lume.store";
const SUPPORT_PHONE = "+1 (555) 014-2026";

const inquiryTopics = [
  "Order status",
  "Returns & exchanges",
  "Shipping & delivery",
  "Product & sizing",
  "Gift cards",
  "Press & partnerships",
  "Other",
];

const quickLinks = [
  {
    title: "Track an order",
    description: "Check delivery progress and carrier updates by order number.",
    href: "/track-order",
  },
  {
    title: "Shipping & delivery",
    description: "Free standard shipping over $150 and express 2-day options.",
    href: "/shipping",
  },
  {
    title: "Returns & exchanges",
    description: "Start a free 30-day return or exchange request.",
    href: "/returns",
  },
  {
    title: "Help center",
    description: "Search answers across orders, payments, promo codes, and care.",
    href: "/help",
  },
];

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

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(inquiryTopics[0]);
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(null);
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

  const handleCopyEmail = async () => {
    let copied = false;

    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(SUPPORT_EMAIL);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      copied = copyWithFallback(SUPPORT_EMAIL);
    }

    if (copied) {
      showCopyStatus("copied");
    } else {
      showCopyStatus("error");
      window.prompt("Copy support email:", SUPPORT_EMAIL);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanOrderId = orderId.trim().replace(/^#/, "").toUpperCase();
    const cleanMessage = message.trim();

    if (!cleanName) {
      setFormError("Please enter your name.");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (cleanMessage.length < 10) {
      setFormError("Please write a short message (at least 10 characters).");
      return;
    }

    setFormError("");
    const suffix = String(Date.now()).slice(-5);
    setSubmitted({
      referenceId: `MSG-${suffix}`,
      name: cleanName,
      email: cleanEmail,
      topic,
      orderId: cleanOrderId,
      message: cleanMessage,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setName("");
    setEmail("");
    setTopic(inquiryTopics[0]);
    setOrderId("");
    setMessage("");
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
          <span className="text-[#111111] font-medium">Contact</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Get in touch
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Contact <span className="italic font-normal">us</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-125">
              Questions about an order, sizing, or a piece you have your eye on?
              Send us a note and our team typically replies within one business
              day.
            </p>
          </div>

          <Link
            href="/help"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Help center
          </Link>
        </div>

        {/* Main Grid: Form + Direct Contact Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left: Message Form / Confirmation */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="font-serif font-normal text-3xl text-[#111111]">
                Send a <span className="italic font-normal">message</span>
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
                      Message drafted ({submitted.referenceId})
                    </p>
                    <p className="text-xs text-[#767676]">
                      Demo mode — no email has been sent yet.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-black/10">
                  <div>
                    <dt className="text-[#767676]">Name</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5">
                      {submitted.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#767676]">Email</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5 break-all">
                      {submitted.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#767676]">Topic</dt>
                    <dd className="font-semibold text-[#111111] mt-0.5">
                      {submitted.topic}
                    </dd>
                  </div>
                  {submitted.orderId && (
                    <div>
                      <dt className="text-[#767676]">Order number</dt>
                      <dd className="font-semibold text-[#111111] mt-0.5 tabular-nums">
                        {submitted.orderId}
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-[#767676]">Message</dt>
                    <dd className="text-[#444444] leading-relaxed mt-0.5 whitespace-pre-line">
                      {submitted.message}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer"
                  >
                    Send another message
                  </button>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                      `[${submitted.topic}] ${submitted.orderId ? `Order #${submitted.orderId}` : submitted.referenceId}`
                    )}`}
                    className="text-xs sm:text-sm font-medium text-[#111111] underline underline-offset-2 hover:opacity-75 transition"
                  >
                    Open in email app
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-[#767676] leading-relaxed">
                  Backend form delivery isn&apos;t connected yet. Submit this
                  form to preview your message summary and reference ID.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Your name <span className="text-[#E25555]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="Full name"
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Email address <span className="text-[#E25555]">*</span>
                    </label>
                    <input
                      id="contact-email"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                    >
                      {inquiryTopics.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-order-id"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Order number (optional)
                    </label>
                    <input
                      id="contact-order-id"
                      type="text"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="e.g. LUME-2048"
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-semibold text-[#111111]"
                    >
                      Message <span className="text-[#E25555]">*</span>
                    </label>
                    <span className="text-[11px] text-[#767676]">
                      {message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="Tell us how we can help..."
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
                  Send message
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Channels & Studio Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#111111] text-white rounded-[28px] p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
                  Direct channels
                </p>
                <h2 className="font-serif font-normal text-3xl leading-tight">
                  Talk to <span className="italic font-normal">care</span>
                </h2>
              </div>

              <div className="space-y-4 pt-1 border-t border-white/10">
                <div className="flex items-start justify-between gap-3 pt-3">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                      Email
                    </span>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-sm font-semibold text-white hover:underline mt-0.5 block"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition cursor-pointer shrink-0 ${
                      copyStatus === "error"
                        ? "bg-[#E25555]/20 text-[#F27979]"
                        : "bg-white/10 hover:bg-white/20 text-[#C8F542]"
                    }`}
                  >
                    {copyStatus === "copied"
                      ? "Copied!"
                      : copyStatus === "error"
                      ? "Copy failed"
                      : "Copy email"}
                  </button>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                    Phone
                  </span>
                  <a
                    href="tel:+15550142026"
                    className="text-sm font-semibold text-white hover:underline mt-0.5 block tabular-nums"
                  >
                    {SUPPORT_PHONE}
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                    Support hours
                  </span>
                  <p className="text-sm text-white/85 mt-0.5">
                    Mon&ndash;Sun &middot; 8am&ndash;10pm
                  </p>
                  <p className="text-xs text-white/50 mt-1">
                    Email replies usually arrive within one business day.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-black/5 p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                Design studio
              </p>
              <h3 className="text-base font-semibold text-[#111111] mb-1.5">
                lumé Studio &mdash; Copenhagen
              </h3>
              <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                Considered essentials designed in Copenhagen and made
                responsibly. For press or wholesale inquiries, choose{" "}
                <span className="font-medium text-[#111111]">
                  Press &amp; partnerships
                </span>{" "}
                in the form.
              </p>
            </div>
          </div>
        </div>

        {/* Helpful Links Row (all active routes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group bg-white rounded-3xl p-6 border border-black/5 hover:border-black/15 transition flex flex-col"
            >
              <h3 className="text-sm font-semibold text-[#111111] mb-1.5 group-hover:underline">
                {item.title}
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed mb-4">
                {item.description}
              </p>
              <span className="mt-auto text-xs font-semibold text-[#111111]">
                Open &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}