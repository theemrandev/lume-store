"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};
const FREE_SHIPPING_THRESHOLD = 150;

const navLinks = [
  { name: "Shop", href: "/shop" },
  { name: "New in", href: "/new-in" },
  { name: "Collections", href: "/collections", hasDropdown: true },
  { name: "Journal", href: "/journal" },
  { name: "Sale", href: "/sale", isSale: true },
];

const collectionLinks = [
  { name: "All collections", href: "/collections" },
  { name: "Shop all products", href: "/shop" },
  { name: "New arrivals", href: "/new-in" },
  { name: "Gift cards", href: "/gift-cards" },
  { name: "Sale", href: "/sale", isSale: true },
  { name: "The Journal", href: "/journal" },
];

const utilityLinks = [
  { name: "Gift cards", href: "/gift-cards" },
  { name: "Track order", href: "/track-order" },
  { name: "Help", href: "/help" },
  { name: "Account", href: "/account" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, wishlist } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const collectionsRef = useRef(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!collectionsOpen) return;

    const handleClickOutside = (event) => {
      if (
        collectionsRef.current &&
        !collectionsRef.current.contains(event.target)
      ) {
        setCollectionsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setCollectionsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [collectionsOpen]);

  if (pathname?.startsWith("/checkout")) return null;

  const isRouteActive = (href) =>
    pathname === href || pathname?.startsWith(`${href}/`);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
    setMobileMenuOpen(false);
    setCollectionsOpen(false);
  };

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-[#0E0E0E] text-[#F2F2F2] text-xs py-2.5">
        <div className="max-w-340 mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-2 text-[#E5E5E5]">
            <span>EN &middot; USD $</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 mx-auto md:mx-0 text-center">
            <span className="text-[#C8F542] text-sm leading-none">&#10022;</span>
            <span>
              Free shipping on orders over ${FREE_SHIPPING_THRESHOLD} &mdash;{" "}
              <Link
                href="/journal"
                className="underline underline-offset-2 hover:opacity-80 transition"
              >
                The Linen Edit is here
              </Link>
            </span>
            <span className="text-[#C8F542] text-sm leading-none">&#10022;</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[#E5E5E5]">
            <Link href="/track-order" className="hover:opacity-75 transition">
              Track order
            </Link>
            <span>&middot;</span>
            <Link href="/help" className="hover:opacity-75 transition">
              Help
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#E2DDD2] py-4 sm:py-5">
        <div className="max-w-340 mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-[34px] sm:text-[38px] font-medium text-[#111111] leading-none tracking-tight"
          >
            lumé.
          </Link>

          {/* Center Pill Navigation (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-1.5 bg-white p-1.5 rounded-full"
          >
            {navLinks.map((item) => {
              const isActive = isRouteActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.name} ref={collectionsRef} className="relative">
                    <button
                      type="button"
                      aria-expanded={collectionsOpen}
                      aria-haspopup="menu"
                      onClick={() => setCollectionsOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer ${
                        isActive || collectionsOpen
                          ? "bg-[#111111] text-white"
                          : "text-[#111111] hover:bg-[#F4F2ED]"
                      }`}
                    >
                      <span>{item.name}</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform duration-200 ${
                          collectionsOpen ? "rotate-180" : ""
                        }`}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    {collectionsOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-[calc(100%+10px)] w-52 bg-white rounded-2xl p-2 shadow-lg border border-black/10 z-50"
                      >
                        {collectionLinks.map((subItem) => {
                          const subActive = pathname === subItem.href;
                          return (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              role="menuitem"
                              onClick={() => setCollectionsOpen(false)}
                              className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition ${
                                subActive
                                  ? "bg-[#111111] text-white"
                                  : subItem.isSale
                                  ? "text-[#E5484D] hover:bg-[#FFF1F1]"
                                  : "text-[#111111] hover:bg-[#F4F2ED]"
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-full transition ${
                    isActive
                      ? "bg-[#111111] text-white"
                      : item.isSale
                      ? "text-[#E5484D] hover:bg-[#FFF1F1]"
                      : "text-[#111111] hover:bg-[#F4F2ED]"
                  }`}
                >
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Search & Action Icons */}
          <div className="flex items-center gap-2.5">
            {/* Search Input (xl+) */}
            <form
              onSubmit={handleSearch}
              className="hidden xl:flex items-center gap-2.5 bg-white border border-black/10 rounded-full px-4 py-2.5 w-57.5"
            >
              <button
                type="submit"
                aria-label="Submit search"
                className="text-[#767676] hover:text-[#111111] transition shrink-0 cursor-pointer"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full bg-transparent outline-none text-sm text-[#111111] placeholder:text-[#767676]"
              />
            </form>

            {/* Compact Search Link (lg to xl) */}
            <Link
              href="/shop"
              aria-label="Search products"
              className="hidden lg:flex xl:hidden w-10.5 h-10.5 rounded-full bg-white text-[#111111] items-center justify-center hover:-translate-y-0.5 transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </Link>

            {/* Account */}
            <Link
              href="/account"
              aria-label="Account"
              className="w-10 h-10 sm:w-10.5 sm:h-10.5 rounded-full bg-white text-[#111111] flex items-center justify-center hover:-translate-y-0.5 transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative w-10 h-10 sm:w-10.5 sm:h-10.5 rounded-full bg-white text-[#111111] flex items-center justify-center hover:-translate-y-0.5 transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {mounted && wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4.75 h-4.75 px-1 rounded-full bg-[#111111] text-white text-[11px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative w-10 h-10 sm:w-10.5 sm:h-10.5 rounded-full bg-[#111111] text-white flex items-center justify-center hover:-translate-y-0.5 transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {mounted && itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4.75 h-4.75 px-1 rounded-full bg-[#C8F542] text-[#111111] text-[11px] font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-full bg-white text-[#111111] flex items-center justify-center cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 px-4 sm:px-8">
            <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
              {/* Mobile Search */}
              <form
                onSubmit={handleSearch}
                className="flex items-center gap-2 bg-[#F4F2ED] rounded-full px-4 py-2.5"
              >
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="text-[#767676] shrink-0 cursor-pointer"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-transparent outline-none text-sm text-[#111111]"
                />
              </form>

              {/* Mobile Primary Links */}
              <div className="flex flex-col gap-1">
                {navLinks.map((item) => {
                  const isActive = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium ${
                        isActive
                          ? "bg-[#111111] text-white"
                          : item.isSale
                          ? "text-[#E5484D]"
                          : "text-[#111111] hover:bg-[#F4F2ED]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Utility Links */}
              <div className="border-t border-black/10 pt-2 flex flex-col gap-1">
                {utilityLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-[#555555] hover:bg-[#F4F2ED] hover:text-[#111111]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}