"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const LAST_UPDATED = "December 19, 2026";
const COOKIE_PREFS_KEY = "lume_cookie_preferences";
const DEFAULT_PREFS = { preferences: true, analytics: false };
const DEFAULT_PREFS_JSON = JSON.stringify(DEFAULT_PREFS);

function subscribeCookiePrefs(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getCookiePrefsSnapshot() {
  try {
    return localStorage.getItem(COOKIE_PREFS_KEY) || DEFAULT_PREFS_JSON;
  } catch {
    return DEFAULT_PREFS_JSON;
  }
}

function parsePrefs(raw) {
  try {
    const parsed = JSON.parse(raw);
    return {
      preferences:
        typeof parsed?.preferences === "boolean" ? parsed.preferences : true,
      analytics:
        typeof parsed?.analytics === "boolean" ? parsed.analytics : false,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

const storageRows = [
  {
    name: "Bag, wishlist, promo & reviews",
    type: "Essential",
    purpose:
      "Keeps shopping bag items, saved wishlist products, promo state, and submitted reviews across refreshes.",
    duration: "Until cleared",
  },
  {
    name: "lume_newsletter_email",
    type: "Preferences",
    purpose:
      "Remembers your footer newsletter signup and keeps the LUME15 welcome status visible.",
    duration: "Until cleared",
  },
  {
    name: "lume_cookie_preferences",
    type: "Preferences",
    purpose: "Stores your choices made on this Cookie Policy page.",
    duration: "Until cleared",
  },
];

export default function CookiesPage() {
  const savedRaw = useSyncExternalStore(
    subscribeCookiePrefs,
    getCookiePrefsSnapshot,
    () => DEFAULT_PREFS_JSON
  );
  const savedPrefs = parsePrefs(savedRaw);

  const [draftPrefs, setDraftPrefs] = useState(null);
  const [savedMessage, setSavedMessage] = useState("");
  const timerRef = useRef(null);

  const currentPrefs = draftPrefs ?? savedPrefs;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const persistPrefs = (nextPrefs, message) => {
    setDraftPrefs(nextPrefs);
    try {
      localStorage.setItem(COOKIE_PREFS_KEY, JSON.stringify(nextPrefs));
    } catch {
      // Ignore storage access errors
    }
    setSavedMessage(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSavedMessage(""), 2400);
  };

  const togglePref = (key) => {
    setDraftPrefs((prev) => {
      const base = prev ?? savedPrefs;
      return { ...base, [key]: !base[key] };
    });
    if (savedMessage) setSavedMessage("");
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
          <span className="text-[#111111] font-medium">Cookie Policy</span>
        </nav>

        {/* Page Heading */}
        <div className="bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                Legal &middot; Updated {LAST_UPDATED}
              </span>
              <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-3">
                Cookie <span className="italic font-normal">policy</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#767676] max-w-135">
                How lumé uses cookies and browser storage to remember your bag,
                wishlist, and preferences—plus controls to adjust optional
                categories.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/privacy"
                className="bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Preferences Card */}
        <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                Browser controls
              </span>
              <h2 className="font-serif font-normal text-3xl sm:text-[38px] leading-none text-[#111111]">
                Manage <span className="italic font-normal">preferences</span>
              </h2>
            </div>
            <span className="self-start sm:self-auto bg-[#F4F1EB] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full">
              Saved locally
            </span>
          </div>

          <div className="divide-y divide-black/10 border-t border-b border-black/10 mb-6">
            {/* Essential */}
            <div className="py-5 flex items-start sm:items-center justify-between gap-4">
              <div className="max-w-170">
                <h3 className="text-sm font-semibold text-[#111111] mb-1">
                  Essential storage
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  Required to keep your shopping bag, wishlist, promo codes, and
                  basic site navigation working properly.
                </p>
              </div>
              <span className="bg-[#C8F542] text-[#111111] text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full shrink-0">
                Required
              </span>
            </div>

            {/* Preferences */}
            <div className="py-5 flex items-start sm:items-center justify-between gap-4">
              <div className="max-w-170">
                <h3 className="text-sm font-semibold text-[#111111] mb-1">
                  Preferences
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  Remembers optional details such as your footer newsletter
                  signup status and cookie settings.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={currentPrefs.preferences}
                aria-label="Toggle preference cookies"
                onClick={() => togglePref("preferences")}
                className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer shrink-0 ${
                  currentPrefs.preferences ? "bg-[#111111]" : "bg-black/15"
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
                    currentPrefs.preferences ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Analytics */}
            <div className="py-5 flex items-start sm:items-center justify-between gap-4">
              <div className="max-w-170">
                <h3 className="text-sm font-semibold text-[#111111] mb-1">
                  Analytics
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  Would be used in a live store to understand aggregate page
                  performance. No third-party analytics trackers are currently
                  active in this preview.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={currentPrefs.analytics}
                aria-label="Toggle analytics cookies"
                onClick={() => togglePref("analytics")}
                className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer shrink-0 ${
                  currentPrefs.analytics ? "bg-[#111111]" : "bg-black/15"
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
                    currentPrefs.analytics ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                persistPrefs(currentPrefs, "Preferences saved locally.")
              }
              className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition cursor-pointer"
            >
              Save preferences
            </button>
            <button
              type="button"
              onClick={() =>
                persistPrefs(
                  { preferences: true, analytics: true },
                  "All optional categories enabled."
                )
              }
              className="bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() =>
                persistPrefs(
                  { preferences: false, analytics: false },
                  "Optional categories turned off."
                )
              }
              className="text-xs sm:text-sm font-medium text-[#555555] hover:text-[#111111] underline underline-offset-4 px-2 py-2 transition cursor-pointer"
            >
              Essential only
            </button>

            {savedMessage && (
              <span
                role="status"
                className="text-xs font-medium text-[#111111] bg-[#C8F542] px-3.5 py-1.5 rounded-full"
              >
                &#10003; {savedMessage}
              </span>
            )}
          </div>
        </div>

        {/* Storage Breakdown Table */}
        <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 mb-10">
          <h2 className="font-serif font-normal text-3xl text-[#111111] mb-2">
            What&apos;s stored in your{" "}
            <span className="italic font-normal">browser</span>
          </h2>
          <p className="text-xs sm:text-[13px] text-[#767676] mb-6">
            You can clear these entries anytime through your browser&apos;s site
            data or privacy settings.
          </p>

          <div className="bg-[#FAF9F6] rounded-[20px] border border-black/5 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-black/10 text-[#767676]">
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Storage item
                  </th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Category
                  </th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-[#111111]">
                {storageRows.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-4 font-semibold whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="bg-white border border-black/10 text-[#111111] text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full">
                        {row.type}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[#555555] leading-relaxed">
                      {row.purpose}
                    </td>
                    <td className="px-4 py-4 text-[#555555] whitespace-nowrap">
                      {row.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-125">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Want more detail?
            </p>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Read our <span className="italic font-normal">privacy policy</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65">
              Or email hello@lume.store if you have questions about browser
              storage or data choices.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Privacy policy
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}