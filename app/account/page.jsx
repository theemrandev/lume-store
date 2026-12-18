"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

const ACCOUNT_KEY = "lume_demo_account";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subscribeAccount(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getAccountSnapshot() {
  try {
    return localStorage.getItem(ACCOUNT_KEY) || "";
  } catch {
    return "";
  }
}

function parseAccount(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.email) return parsed;
    return null;
  } catch {
    return null;
  }
}

export default function AccountPage() {
  const { itemCount, wishlist } = useShop();
  const savedRaw = useSyncExternalStore(
    subscribeAccount,
    getAccountSnapshot,
    () => ""
  );
  const savedUser = parseAccount(savedRaw);

  const [localUser, setLocalUser] = useState(undefined);
  const activeUser = localUser === undefined ? savedUser : localUser;

  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanName = name.trim();

    if (mode === "signup" && !cleanName) {
      setError("Please enter your full name.");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    setError("");
    const userObj = {
      name:
        mode === "signup"
          ? cleanName
          : cleanEmail.split("@")[0].replace(/[._-]/g, " "),
      email: cleanEmail,
      memberSince: "Dec 2026",
    };

    setLocalUser(userObj);
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(userObj));
    } catch {
      // Ignore storage errors
    }
  };

  const handleDemoSignIn = () => {
    const demoUser = {
      name: "Alex Rivera",
      email: "alex@example.com",
      memberSince: "Dec 2026",
    };
    setError("");
    setLocalUser(demoUser);
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(demoUser));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSignOut = () => {
    setLocalUser(null);
    setPassword("");
    try {
      localStorage.removeItem(ACCOUNT_KEY);
    } catch {
      // Ignore storage errors
    }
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
          <span className="text-[#111111] font-medium">Account</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Member area
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Your <span className="italic font-normal">account</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-122.5">
              Access your saved wishlist, shopping bag, order tracking, and
              support details in one place.
            </p>
          </div>

          <span className="inline-flex items-center self-start sm:self-auto bg-[#F4F1EB] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3.5 py-2 rounded-full">
            Demo preview
          </span>
        </div>

        {activeUser ? (
          /* Signed-in Dashboard */
          <div className="space-y-8">
            <div className="bg-[#111111] text-white rounded-[28px] p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
                  Signed in &middot; Member since {activeUser.memberSince}
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-4xl capitalize leading-tight">
                  Welcome back,{" "}
                  <span className="italic font-normal">{activeUser.name}</span>
                </h2>
                <p className="text-xs sm:text-sm text-white/65 mt-1.5">
                  {activeUser.email}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="self-start sm:self-auto bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition cursor-pointer"
              >
                Sign out
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                href="/cart"
                className="group bg-white rounded-3xl p-6 sm:p-7 border border-black/5 hover:border-black/15 transition"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                  Shopping bag
                </span>
                <p className="font-serif font-normal text-4xl text-[#111111] tabular-nums mb-2">
                  {itemCount}
                </p>
                <p className="text-xs text-[#555555] group-hover:underline">
                  View your bag &rarr;
                </p>
              </Link>

              <Link
                href="/wishlist"
                className="group bg-white rounded-3xl p-6 sm:p-7 border border-black/5 hover:border-black/15 transition"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                  Saved wishlist
                </span>
                <p className="font-serif font-normal text-4xl text-[#111111] tabular-nums mb-2">
                  {wishlist.length}
                </p>
                <p className="text-xs text-[#555555] group-hover:underline">
                  Open wishlist &rarr;
                </p>
              </Link>

              <Link
                href="/track-order"
                className="group bg-white rounded-3xl p-6 sm:p-7 border border-black/5 hover:border-black/15 transition"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                  Recent orders
                </span>
                <p className="font-serif font-normal text-3xl text-[#111111] mb-3">
                  Track status
                </p>
                <p className="text-xs text-[#555555] group-hover:underline">
                  Go to order tracking &rarr;
                </p>
              </Link>
            </div>

            <div className="bg-white rounded-3xl border border-black/5 p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  Need help with an order or return?
                </h3>
                <p className="text-xs text-[#767676] mt-0.5">
                  Start a free 30-day return or reach our care team anytime.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/returns"
                  className="bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs font-medium px-5 py-2.5 rounded-full transition"
                >
                  Returns
                </Link>
                <Link
                  href="/help"
                  className="bg-[#111111] hover:bg-black/85 text-white text-xs font-medium px-5 py-2.5 rounded-full transition"
                >
                  Help center
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Sign In / Create Account View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-[28px] border border-black/5 p-6 sm:p-8">
              <div className="inline-flex bg-[#FAF9F6] border border-black/10 p-1 rounded-full mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setError("");
                  }}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                    mode === "signin"
                      ? "bg-[#111111] text-white"
                      : "text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setError("");
                  }}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                    mode === "signup"
                      ? "bg-[#111111] text-white"
                      : "text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  Create account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="account-name"
                      className="block text-xs font-semibold text-[#111111] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="account-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Your name"
                      className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="account-email"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="account-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="account-password"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="account-password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="At least 6 characters"
                    className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#E25555]">{error}</p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-7 py-3 rounded-full transition cursor-pointer"
                  >
                    {mode === "signin" ? "Sign in" : "Create account"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDemoSignIn}
                    className="bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition cursor-pointer"
                  >
                    Try demo account
                  </button>
                </div>

                <p className="text-[11px] text-[#767676] pt-1">
                  Demo mode stores your session locally in your browser—no real
                  password is sent anywhere.
                </p>
              </form>
            </div>

            <div className="lg:col-span-6 bg-[#111111] text-white rounded-[28px] p-7 sm:p-10 space-y-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
                  Quick access
                </p>
                <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
                  Everything in{" "}
                  <span className="italic font-normal">one place</span>
                </h2>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                  You can shop, save wishlist pieces, and check out as a guest
                  anytime—or preview the member dashboard locally.
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10 text-xs sm:text-sm text-white/85">
                <p className="flex items-center gap-2.5">
                  <span className="text-[#C8F542]">&#10003;</span>
                  <span>Current bag count: {itemCount}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <span className="text-[#C8F542]">&#10003;</span>
                  <span>Saved wishlist items: {wishlist.length}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <span className="text-[#C8F542]">&#10003;</span>
                  <span>Free standard shipping over $150</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/track-order"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
                >
                  Track an order
                </Link>
                <Link
                  href="/wishlist"
                  className="text-xs sm:text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 px-2 py-2 transition"
                >
                  View wishlist
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}