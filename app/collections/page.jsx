import Link from "next/link";
import { products } from "@/data/products";

export const metadata = {
  title: "Collections — lumé.",
  description:
    "Browse curated lumé collections across bags, apparel, footwear, watches, audio, and home essentials.",
};

const COLLECTION_COPY = {
  Bags: "Softly structured silhouettes built to carry daily essentials lightly.",
  Apparel: "Breathable natural fabrics and relaxed shapes for year-round layering.",
  Footwear: "Balanced cushioning and minimal profiles designed for all-day wear.",
  Watches: "Slim, legible dials and supple straps made to outlast seasonal trends.",
  Audio: "Focused sound and long-wear comfort for quiet work on the move.",
  Home: "Tactile stoneware, matte finishes, and calm objects for everyday spaces.",
  Accessories: "Small finishing pieces chosen for utility and quiet detail.",
};

function buildCollections(items) {
  const map = new Map();

  for (const item of items) {
    const key = item.category || "Essentials";
    if (!map.has(key)) {
      map.set(key, {
        name: key,
        description:
          COLLECTION_COPY[key] ||
          "Considered everyday pieces designed in Copenhagen and made to last.",
        count: 0,
        minPrice: item.price,
        coverImage: item.image,
        coverBg: item.bg || "#E8DFD3",
        href: `/shop?category=${encodeURIComponent(key)}`,
      });
    }

    const entry = map.get(key);
    entry.count += 1;
    if (typeof item.price === "number" && item.price < entry.minPrice) {
      entry.minPrice = item.price;
    }
  }

  return Array.from(map.values());
}

export default function CollectionsPage() {
  const collections = buildCollections(products);
  const featured = products[0] || null;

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
          <span className="text-[#111111] font-medium">Collections</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Curated edits
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              All <span className="italic font-normal">collections</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-122.5">
              Explore every lumé category in one place—refined everyday staples
              designed to pair effortlessly together.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Shop all products
          </Link>
        </div>

        {/* Featured Editorial Banner */}
        {featured && (
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden bg-white border border-black/5 mb-12">
            <div
              className="lg:col-span-6 relative aspect-4/3 lg:aspect-auto lg:min-h-85 overflow-hidden"
              style={{ backgroundColor: featured.bg }}
            >
              <img
                src="/images/shop-style-guide.jpg"
                alt="The Linen Edit"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-5 left-5 bg-[#C8F542] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full">
                Featured edit
              </span>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-3">
                  Seasonal spotlight
                </span>
                <h2 className="font-serif font-normal text-[36px] sm:text-[44px] leading-[1.06] tracking-tight text-[#111111] mb-3">
                  The Linen <span className="italic font-normal">Edit</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-110">
                  Quiet, breathable essentials made for warm days and easy
                  layering. Pair washed neutrals with structured leather accents.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/new-in"
                  className="inline-flex items-center justify-center bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
                >
                  Shop new in
                </Link>
                <Link
                  href="/journal"
                  className="inline-flex items-center justify-center bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
                >
                  Read the journal
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {collections.map((col) => (
            <Link
              key={col.name}
              href={col.href}
              className="group bg-white rounded-3xl border border-black/5 overflow-hidden flex flex-col hover:border-black/15 transition"
            >
              <div
                className="relative aspect-4/3 overflow-hidden"
                style={{ backgroundColor: col.coverBg }}
              >
                <img
                  src={col.coverImage}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#111111] text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                  {col.count} {col.count === 1 ? "piece" : "pieces"}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h2 className="font-serif font-normal text-3xl text-[#111111] group-hover:underline underline-offset-4">
                    {col.name}
                  </h2>
                  <span className="text-xs text-[#767676] tabular-nums shrink-0">
                    From ${col.minPrice}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed mb-5">
                  {col.description}
                </p>

                <div className="mt-auto pt-3 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-[#111111]">
                  <span>Explore {col.name}</span>
                  <span className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Gifting made simple
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight">
              Not sure what to{" "}
              <span className="italic font-normal">pick</span>?
            </h2>
          </div>
          <Link
            href="/gift-cards"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
          >
            Shop gift cards
          </Link>
        </div>
      </div>
    </section>
  );
}