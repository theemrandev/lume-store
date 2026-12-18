import Link from "next/link";
import { products } from "@/data/products";

function ArrowIcon() {
  return (
    <svg
      width="15"
      height="15"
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
  );
}

function formatProductCount(count) {
  return `${count} ${count === 1 ? "product" : "products"}`;
}

export default function CategorySection() {
  const apparelCount = products.filter((p) => p.category === "Apparel").length;
  const accessoriesCount = products.filter(
    (p) => p.category === "Accessories"
  ).length;
  const homeCount = products.filter((p) => p.category === "Home").length;
  const newArrivalsCount = products.filter(
    (p) => p.badge?.toLowerCase() === "new in"
  ).length;

  return (
    <section className="w-full py-12 sm:py-16">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Browse
            </span>
            <h2 className="font-serif font-normal text-[42px] sm:text-[52px] leading-none tracking-tight text-[#111111]">
              Shop by <span className="italic font-normal">category</span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-3 self-start sm:self-auto bg-white/80 hover:bg-white border border-black/10 text-[#111111] text-sm font-medium pl-5 pr-2 py-2 rounded-full transition"
          >
            <span>View all categories</span>
            <span className="w-8 h-8 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center">
              <ArrowIcon />
            </span>
          </Link>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* COLUMN 1: Apparel (Tall Card) */}
          <Link
            href="/shop?category=Apparel"
            className="group relative rounded-3xl overflow-hidden min-h-105 lg:min-h-135 bg-[#D6CFC2] block"
          >
            <img
              src="/images/cat-apparel.jpg"
              alt="Apparel"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-full py-2.5 pl-5 pr-2.5 flex items-center justify-between gap-6 shadow-sm sm:min-w-55">
              <div>
                <h3 className="text-sm font-semibold text-[#111111] leading-tight">
                  Apparel
                </h3>
                <p className="text-xs text-[#767676]">
                  {formatProductCount(apparelCount)}
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center shrink-0">
                <ArrowIcon />
              </span>
            </div>
          </Link>

          {/* COLUMN 2: Accessories (Top) + New Arrivals & Gift Cards (Bottom) */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* Top: Accessories */}
            <Link
              href="/shop?category=Accessories"
              className="group relative rounded-3xl overflow-hidden min-h-65 flex-1 bg-[#D6CFC2] block"
            >
              <img
                src="/images/cat-accessories.jpg"
                alt="Accessories"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-full py-2.5 pl-5 pr-2.5 flex items-center justify-between gap-6 shadow-sm sm:min-w-55">
                <div>
                  <h3 className="text-sm font-semibold text-[#111111] leading-tight">
                    Accessories
                  </h3>
                  <p className="text-xs text-[#767676]">
                    {formatProductCount(accessoriesCount)}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center shrink-0">
                  <ArrowIcon />
                </span>
              </div>
            </Link>

            {/* Bottom: 2 Small Cards */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 flex-1">
              {/* New Arrivals (Lime Card) */}
              <Link
                href="/shop?sort=Newest"
                className="group bg-[#C8F542] text-[#111111] rounded-3xl p-5 sm:p-6 flex flex-col justify-between min-h-60 hover:brightness-95 transition"
              >
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111111]/70 mb-2">
                    Just landed
                  </span>
                  <h3 className="font-serif font-normal text-3xl sm:text-[34px] leading-[1.02]">
                    New
                    <br />
                    arrivals
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-2 pt-4">
                  <span className="text-xs font-medium">
                    {newArrivalsCount}{" "}
                    {newArrivalsCount === 1 ? "new style" : "new styles"}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition">
                    <ArrowIcon />
                  </span>
                </div>
              </Link>

              {/* Gift Cards (Black Card) */}
              <Link
                href="/gift-cards"
                className="group bg-[#111111] text-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between min-h-60 hover:bg-[#1a1a1a] transition"
              >
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60 mb-2">
                    The perfect gift
                  </span>
                  <h3 className="font-serif font-normal text-3xl sm:text-[34px] leading-[1.02]">
                    Gift
                    <br />
                    cards
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-2 pt-4">
                  <span className="text-xs text-white/80">From $25</span>
                  <span className="w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition">
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* COLUMN 3: Home & Living (Tall Card) */}
          <Link
            href="/shop?category=Home"
            className="group relative rounded-3xl overflow-hidden min-h-105 lg:min-h-135 bg-[#D6CFC2] block"
          >
            <img
              src="/images/cat-home.jpg"
              alt="Home & Living"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-full py-2.5 pl-5 pr-2.5 flex items-center justify-between gap-6 shadow-sm sm:min-w-55">
              <div>
                <h3 className="text-sm font-semibold text-[#111111] leading-tight">
                  Home &amp; Living
                </h3>
                <p className="text-xs text-[#767676]">
                  {formatProductCount(homeCount)}
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center shrink-0">
                <ArrowIcon />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}