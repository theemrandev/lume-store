import Link from "next/link";
import { products } from "@/data/products";

export default function HeroSection() {
  const featuredProduct =
    products.find((p) => p.name === "Mara Leather Tote") ||
    products.find((p) => p.category === "Bags") ||
    products[0];

  return (
    <section className="w-full py-4 sm:py-6">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {/* LEFT CARD */}
          <div className="bg-white rounded-[28px] p-7 sm:p-11 lg:p-14 flex flex-col justify-between gap-10">
            <div>
              {/* Top Pill Badge */}
              <div className="inline-flex items-center gap-2.5 bg-[#F4F2ED] p-1 pr-4 rounded-full mb-8">
                <span className="bg-[#C8F542] text-[#111111] text-[11px] font-bold px-2.5 py-0.5 rounded-full tracking-wide">
                  NEW
                </span>
                <span className="text-xs font-medium text-[#111111]">
                  Spring / Summer &apos;26 Collection
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-[52px] sm:text-[64px] lg:text-[74px] leading-[0.98] tracking-tight text-[#111111] mb-6">
                Quiet luxury,
                <br />
                <span className="italic font-normal">everyday</span> wear.
              </h1>

              {/* Subtitle */}
              <p className="text-[#555555] text-sm sm:text-[15px] leading-relaxed max-w-105 mb-8">
                Thoughtfully made essentials in natural fabrics &mdash; designed
                to last, priced to live in. Free returns for 30 days.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-4 bg-[#111111] text-white text-sm font-medium pl-6 pr-2 py-2 rounded-full hover:opacity-90 transition"
                >
                  <span>Shop the collection</span>
                  <span className="w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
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
                </Link>

                <Link
                  href="/shop?sort=Newest"
                  className="inline-flex items-center justify-center border border-black/15 text-[#111111] text-sm font-medium px-6 py-3.5 rounded-full hover:bg-[#F4F2ED] transition"
                >
                  Explore lookbook
                </Link>
              </div>
            </div>

            {/* Bottom Customer Rating */}
            <div className="flex items-center gap-3.5 pt-2">
              {/* Overlapping Avatars */}
              <div className="flex -space-x-2.5">
                <img
                  src="/images/avatar-1.jpg"
                  alt="Customer 1"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white bg-[#E2DDD2]"
                />
                <img
                  src="/images/avatar-2.jpg"
                  alt="Customer 2"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white bg-[#D6CFC2]"
                />
                <img
                  src="/images/avatar-3.jpg"
                  alt="Customer 3"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white bg-[#C8C0B2]"
                />
              </div>

              {/* Stars & Text */}
              <div>
                <div className="flex items-center gap-1.5 text-[#111111]">
                  <span className="text-xs tracking-widest">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </span>
                  <span className="text-xs font-semibold">4.9/5</span>
                </div>
                <p className="text-xs text-[#767676]">
                  Loved by 20,000+ customers
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CARD (IMAGE + BADGES) */}
          <div className="relative rounded-[28px] overflow-hidden min-h-115 lg:min-h-150 bg-[#D6CFC2]">
            {/* Hero Model Image */}
            <img
              src="/images/hero-model.jpg"
              alt="The Linen Edit"
              className="w-full h-full object-cover object-top"
            />

            {/* Top-Right Discount Badge */}
            <Link
              href="/shop?search=linen"
              className="absolute top-5 right-5 bg-[#C8F542] text-[#111111] rounded-2xl px-5 py-3.5 text-center shadow-sm hover:scale-[1.03] transition"
            >
              <div className="font-serif text-3xl sm:text-4xl font-medium leading-none">
                -30%
              </div>
              <div className="text-[11px] font-medium mt-1">
                on linen essentials
              </div>
            </Link>

            {/* Bottom-Left Featured Product Card */}
            {featuredProduct && (
              <Link
                href={`/product/${featuredProduct.id}`}
                className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white/90 backdrop-blur-md rounded-2xl p-2.5 pr-3.5 flex items-center justify-between gap-4 shadow-sm hover:bg-white transition sm:min-w-72.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                    style={{ backgroundColor: featuredProduct.bg || "#EFECE6" }}
                  />
                  <div>
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-[#767676]">
                      Featured
                    </span>
                    <h3 className="text-sm font-semibold text-[#111111] leading-snug">
                      {featuredProduct.name}
                    </h3>
                    <span className="text-xs text-[#555555]">
                      ${Number(featuredProduct.price).toFixed(2)}
                    </span>
                  </div>
                </div>

                <span className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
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
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}