import Link from "next/link";

export const metadata = {
  title: "Sustainability — lumé.",
  description:
    "How lumé approaches thoughtful sourcing, responsible packaging, product longevity, and everyday care.",
};

const commitments = [
  {
    step: "01",
    title: "Fewer, better pieces",
    body: "We focus on core everyday silhouettes designed to stay in rotation across seasons rather than pushing rapid disposable cycles.",
  },
  {
    step: "02",
    title: "Thoughtful packaging",
    body: "Orders ship wrapped in protective tissue, and printed gift cards arrive in minimalist recycled-cotton sleeves instead of plastic cases.",
  },
  {
    step: "03",
    title: "Longevity first",
    body: "The lowest-impact item is the one you keep using. Every lumé piece comes with a 2-year warranty covering manufacturing defects.",
  },
  {
    step: "04",
    title: "Care over replacement",
    body: "Simple care habits—gentle cleaning, dry storage, and proper airing—extend the usable life of leather, linen, footwear, and ceramics.",
  },
];

const materialGuide = [
  {
    material: "Leather goods",
    focus: "Everyday structure & aging",
    care: "Stuff lightly with tissue to keep shape, wipe dust with a dry microfiber cloth, and store out of direct sunlight.",
  },
  {
    material: "Linen & textiles",
    focus: "Breathable natural drape",
    care: "Wash gently when needed and air dry to help fibers soften naturally while reducing heat wear.",
  },
  {
    material: "Footwear",
    focus: "Comfort & long-term wear",
    care: "Air pairs out between consecutive wears so linings dry fully, and spot-clean midsoles promptly.",
  },
  {
    material: "Stoneware & home",
    focus: "Matte finishes & durability",
    care: "Dust with a soft cloth and avoid sudden temperature swings or abrasive pads on glazed surfaces.",
  },
];

const roadmapItems = [
  {
    status: "In practice",
    title: "2-year warranty & care notes",
    detail: "Every product page includes care guidance alongside warranty coverage to support long-term ownership.",
  },
  {
    status: "In practice",
    title: "Recycled-cotton gift sleeves",
    detail: "Printed gift cards ship inside reusable paper and cotton sleeves without glossy lamination.",
  },
  {
    status: "Ongoing",
    title: "Lighter protective shipping wraps",
    detail: "Reviewing box sizing and paper-based void fill to reduce wasted transit space on standard orders.",
  },
];

export default function SustainabilityPage() {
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
          <Link href="/about" className="hover:text-[#111111] transition">
            About lumé
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">Sustainability</span>
        </nav>

        {/* Hero Card */}
        <div className="bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-12">
          <div className="max-w-175">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Responsible design
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-4">
              Made with <span className="italic font-normal">intention</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-6">
              Making things responsibly starts with making less—and making it
              last. We prefer clear, practical steps around durability,
              packaging, and everyday care over vague promises.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
              >
                About lumé
              </Link>
              <Link
                href="/journal"
                className="inline-flex items-center justify-center bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
              >
                Read styling &amp; care notes
              </Link>
            </div>
          </div>
        </div>

        {/* Four Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {commitments.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-6 border border-black/5"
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

        {/* Material & Care Table */}
        <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                Keep it longer
              </span>
              <h2 className="font-serif font-normal text-[32px] sm:text-[40px] leading-none tracking-tight text-[#111111]">
                Material <span className="italic font-normal">care</span>
              </h2>
            </div>
            <p className="text-xs text-[#767676]">
              Simple upkeep helps everyday staples age well.
            </p>
          </div>

          <div className="bg-[#FAF9F6] rounded-[20px] border border-black/5 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-black/10 text-[#767676]">
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Material
                  </th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Focus
                  </th>
                  <th className="px-4 py-3 font-semibold">Everyday care</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-[#111111]">
                {materialGuide.map((row) => (
                  <tr key={row.material}>
                    <td className="px-4 py-4 font-semibold whitespace-nowrap">
                      {row.material}
                    </td>
                    <td className="px-4 py-4 text-[#555555] whitespace-nowrap">
                      {row.focus}
                    </td>
                    <td className="px-4 py-4 text-[#555555] leading-relaxed">
                      {row.care}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ongoing Practices */}
        <div className="mb-14">
          <h2 className="font-serif font-normal text-[36px] sm:text-[42px] leading-none tracking-tight text-[#111111] mb-7">
            Where we are <span className="italic font-normal">focused</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {roadmapItems.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
              >
                <span
                  className={`inline-block text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full mb-4 ${
                    item.status === "In practice"
                      ? "bg-[#C8F542] text-[#111111]"
                      : "bg-[#F4F1EB] text-[#111111]"
                  }`}
                >
                  {item.status}
                </span>
                <h3 className="text-base font-semibold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-125">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Questions or feedback?
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Always open to{" "}
              <span className="italic font-normal">better ideas</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65">
              Reach our studio team at hello@lume.store anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Contact us
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Shop collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}