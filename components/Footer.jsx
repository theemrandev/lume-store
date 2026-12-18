"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

const NEWSLETTER_KEY = "lume_newsletter_email";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subscribeNewsletter(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getNewsletterSnapshot() {
  try {
    return localStorage.getItem(NEWSLETTER_KEY) || "";
  } catch {
    return "";
  }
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

const shopLinks = [
  { name: "New arrivals", href: "/shop?sort=Newest" },
  { name: "Apparel", href: "/shop?category=Apparel" },
  { name: "Accessories", href: "/shop?category=Accessories" },
  { name: "Home & Living", href: "/shop?category=Home" },
  { name: "Gift cards", href: "/gift-cards" },
  { name: "Sale", href: "/sale" },
];

const helpLinks = [
  { name: "Order tracking", href: "/track-order" },
  { name: "Shipping & delivery", href: "/shipping" },
  { name: "Returns & exchanges", href: "/returns" },
  { name: "Size guide", href: "/size-guide" },
  { name: "FAQ", href: "/faq" },
];

const companyLinks = [
  { name: "About lumé", href: "/about" },
  { name: "Sustainability", href: "/sustainability" },
  { name: "Journal", href: "/journal" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

const paymentMethods = [
  "VISA",
  "Mastercard",
  "Amex",
  "Apple Pay",
  "G Pay",
  "PayPal",
];

export default function Footer() {
  const { setPromoCode } = useShop();
  const [email, setEmail] = useState("");
  const [localSubscribedEmail, setLocalSubscribedEmail] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState(""); // "" | "copied" | "error"
  const copyTimerRef = useRef(null);

  const savedNewsletterEmail = useSyncExternalStore(
    subscribeNewsletter,
    getNewsletterSnapshot,
    () => ""
  );
  const subscribedEmail = localSubscribedEmail || savedNewsletterEmail;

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

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_REGEX.test(cleaned)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLocalSubscribedEmail(cleaned);
    setEmail("");
    setPromoCode?.("LUME15");

    try {
      localStorage.setItem(NEWSLETTER_KEY, cleaned);
    } catch {
      // Ignore storage access errors
    }
  };

  const handleCopyCode = async () => {
    const code = "LUME15";
    let copied = false;

    if (window.isSecureContext && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      copied = copyWithFallback(code);
    }

    if (copied) {
      showCopyStatus("copied");
    } else {
      showCopyStatus("error");
      window.prompt("Copy promo code:", code);
    }
  };

  return (
    <footer className="w-full mt-12 bg-[#111111] text-white rounded-t-4xl overflow-hidden">
      <div className="max-w-340 mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-20">
        {/* TOP ROW: Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 sm:pb-16 border-b border-white/10">
          <div className="max-w-115">
            <h2 className="font-serif text-[42px] sm:text-[54px] leading-[1.02] tracking-tight mb-4">
              Join the lumé club,
              <br />
              <span className="italic font-normal">get 15% off.</span>
            </h2>
            <p className="text-sm text-white/60 leading-relaxed">
              Early access to drops, members-only sales and styling notes. No
              spam, ever.
            </p>
          </div>

          <div className="w-full max-w-115">
            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-[#1C1C1C] border border-white/15 rounded-full p-1.5 pl-5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/45 pr-3"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#C8F542] text-[#111111] text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full shrink-0 hover:brightness-95 transition cursor-pointer"
              >
                <span>{subscribedEmail ? "Subscribed" : "Subscribe"}</span>
                <span className="w-8 h-8 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </button>
            </form>

            {error && (
              <p className="text-xs text-[#F27979] mt-2.5 pl-2">{error}</p>
            )}

            {subscribedEmail && (
              <div className="mt-3 pl-2 flex flex-wrap items-center gap-2 text-xs text-white/80">
                <span className="text-[#C8F542]">&#10003;</span>
                <span>
                  Subscribed ({subscribedEmail}). Code{" "}
                  <strong className="text-white">LUME15</strong> applied to your
                  bag.
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer ${
                    copyStatus === "error"
                      ? "bg-[#E25555]/20 text-[#F27979]"
                      : "bg-white/10 hover:bg-white/20 text-[#C8F542]"
                  }`}
                >
                  {copyStatus === "copied"
                    ? "Copied"
                    : copyStatus === "error"
                    ? "Copy failed"
                    : "Copy code"}
                </button>
              </div>
            )}

            <p className="text-[11px] text-white/45 mt-3 pl-2">
              By subscribing you agree to our{" "}
              <Link href="/privacy" className="underline hover:text-white">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* MIDDLE ROW: Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 sm:py-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="font-serif text-3xl text-white leading-none inline-block"
            >
              lumé.
            </Link>
            <p className="text-xs sm:text-sm text-white/55 leading-relaxed max-w-65">
              Considered essentials for modern living. Designed in Copenhagen,
              made responsibly.
            </p>

            {/* Social Icons (swap href with your live profile URLs) */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/15 text-white/80 hover:text-white hover:border-white/40 flex items-center justify-center transition"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full border border-white/15 text-white/80 hover:text-white hover:border-white/40 flex items-center justify-center transition"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full border border-white/15 text-white/80 hover:text-white hover:border-white/40 flex items-center justify-center transition"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 20l4-9" />
                  <path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-white/15 text-white/80 hover:text-white hover:border-white/40 flex items-center justify-center transition"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* SHOP */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45 mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* HELP */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45 mb-4">
              Help
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* GET IN TOUCH */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45 mb-4">
              Get in touch
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:hello@lume.store"
                className="block font-medium text-white hover:underline"
              >
                hello@lume.store
              </a>
              <a
                href="tel:+15550142026"
                className="block text-white/75 hover:text-white hover:underline transition"
              >
                +1 (555) 014-2026
              </a>
              <p className="text-xs text-white/45 pt-1">
                Mon&ndash;Sun &middot; 8am&ndash;10pm
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Copyright & Payment Badges */}
        <div className="py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
            <span>&copy; 2026 lumé Studio. All rights reserved.</span>
            <div className="flex items-center gap-2.5">
              <Link href="/privacy" className="hover:text-white transition">
                Privacy
              </Link>
              <span>&middot;</span>
              <Link href="/terms" className="hover:text-white transition">
                Terms
              </Link>
              <span>&middot;</span>
              <Link href="/cookies" className="hover:text-white transition">
                Cookies
              </Link>
            </div>
          </div>

          {/* Payment Method Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="bg-[#1C1C1C] border border-white/10 text-white/80 text-[11px] font-medium px-2.5 py-1 rounded-md"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* GIANT LIME WATERMARK LOGO */}
      <div className="w-full flex justify-center overflow-hidden select-none pointer-events-none pt-2">
        <span className="font-serif text-[#C8F542] text-[130px] sm:text-[210px] lg:text-[290px] leading-[0.72] tracking-tight translate-y-[12%]">
          lumé
        </span>
      </div>
    </footer>
  );
}