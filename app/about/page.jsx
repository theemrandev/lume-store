import Link from "next/link";
import { products } from "@/data/products";

export const metadata = {
  title: "About lumé — lumé.",
  description:
    "Considered essentials for modern living. Designed in Copenhagen, made responsibly.",
};

const brandPillars = [
  {
    value: "2-year",
    label: "Warranty",
    detail: "Every lumé piece includes a 2-year warranty covering manufacturing defects.",
  },
  {
    value: "30 days",
    label: "Free returns",
    detail: "Easy drop-off or scheduled home pickup if something isn't quite right.",
  },
  {
    value: "$150+",
    label: "Free shipping",
    detail: "Free standard delivery automatically applied once your bag qualifies.",
  },
  {
    value: "Small batch",
    label: "Approach",
    detail: "Focused collections built around everyday silhouettes instead of fast seasonal churn.",
  },
];

const designPrinciples = [
  {
    step: "01",
    title: "Quiet form",
    body: "Clean proportions and restrained hardware that stay easy to style across seasons rather than chasing short-lived trends.",
  },
  {
    step: "02",
    title: "Considered materials",
    body: "From supple leather and breathable linen to matte stoneware, materials are chosen for how they feel and soften over time.",
  },
  {
    step: "03",
    title: "Built to last",
    body: "Reinforced everyday touchpoints, clear care guidance, and a 2-year warranty encourage keeping pieces in rotation longer.",
  },
];

export default function AboutPage() {
  const showcaseProducts = products.slice(0, 3);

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
          <span className="text-[#111111] font-medium">About lumé</span>
        </nav>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676]">
              Our story
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111]">
              Considered essentials for{" "}
              <span className="italic font-normal">modern living</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-122.5">
              Designed in Copenhagen and made responsibly, lumé focuses on the
              pieces you reach for every day—bags, footwear, apparel, audio,
              watches, and tactile objects for the home.
            </p>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-122.5">
              Rather than releasing endless seasonal drops, we refine fewer
              silhouettes with durable construction, calm neutral palettes, and
              honest details that settle naturally into daily routines.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
              >
                Explore the shop
              </Link>
              <Link
                href="/sustainability"
                className="inline-flex items-center justify-center bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
              >
                Sustainability
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {showcaseProducts.map((item, idx) => (
              <Link
                key={item.id}
                href={`/product/${item.id}`}
                className={`group relative rounded-[22px] overflow-hidden border border-black/5 ${
                  idx === 0 ? "col-span-2 aspect-video" : "aspect-[4/4.2]"
                }`}
                style={{ backgroundColor: item.bg }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute bottom-3 left-3 bg-white/95 text-[#111111] text-[11px] font-medium px-3 py-1 rounded-full">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Store Standards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {brandPillars.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-3xl p-6 border border-black/5"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                {item.label}
              </span>
              <p className="font-serif font-normal text-3xl text-[#111111] leading-tight mb-2">
                {item.value}
              </p>
              <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Design Principles */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                Studio philosophy
              </span>
              <h2 className="font-serif font-normal text-[36px] sm:text-[44px] leading-none tracking-tight text-[#111111]">
                How we <span className="italic font-normal">design</span>
              </h2>
            </div>
            <Link
              href="/journal"
              className="text-xs sm:text-sm font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 transition self-start sm:self-auto"
            >
              Read the journal &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {designPrinciples.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] text-xs font-semibold mb-4">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Links CTA */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-125">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              lumé Studio &mdash; Copenhagen
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Want to work or{" "}
              <span className="italic font-normal">connect</span> with us?
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Explore open studio roles or send a note to hello@lume.store for
              press, wholesale, and general inquiries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/careers"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              View careers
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