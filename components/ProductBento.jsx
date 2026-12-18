const defaultBento = {
  eyebrow: "Designed for real life",
  title: "Made to be carried",
  titleItalic: "everywhere",
  leftBg: "#DFC8B0",
  topBg: "#9E5A38",
  stats: [
    { value: "1.2kg", label: "Featherlight full-grain leather" },
    { value: '16"', label: "Fits your laptop & more" },
    { value: "∞", label: "Lifetime repair warranty" },
  ],
};

const categoryBento = {
  Bags: defaultBento,
  Footwear: {
    eyebrow: "Engineered for movement",
    title: "Built to go the",
    titleItalic: "distance",
    stats: [
      { value: "260g", label: "Lightweight cushioned stride" },
      { value: "24/7", label: "Breathable all-day comfort" },
      { value: "30d", label: "Wear-test & free returns" },
    ],
  },
  Audio: {
    eyebrow: "Studio-grade tuning",
    title: "Sound shaped for",
    titleItalic: "stillness",
    stats: [
      { value: "40h", label: "Battery life with ANC active" },
      { value: "ANC", label: "Adaptive noise cancellation" },
      { value: "2yr", label: "Full hardware warranty" },
    ],
  },
  Watches: {
    eyebrow: "Precision horology",
    title: "Crafted to outlast",
    titleItalic: "trends",
    stats: [
      { value: "36mm", label: "Balanced brushed steel case" },
      { value: "5ATM", label: "Everyday water resistance" },
      { value: "2yr", label: "Movement & craft warranty" },
    ],
  },
  Apparel: {
    eyebrow: "Natural fabrics",
    title: "Cut to breathe and",
    titleItalic: "move",
    stats: [
      { value: "100%", label: "Responsibly sourced fibers" },
      { value: "365", label: "Easy year-round layering" },
      { value: "30d", label: "Free returns & exchanges" },
    ],
  },
  Accessories: {
    eyebrow: "Finishing touches",
    title: "Small details that",
    titleItalic: "stay",
    stats: [
      { value: "UV400", label: "Everyday protective finish" },
      { value: "30d", label: "Hassle-free home trial" },
      { value: "2yr", label: "Craftsmanship warranty" },
    ],
  },
  Home: {
    eyebrow: "Objects for living",
    title: "Shaped by hand for",
    titleItalic: "calm",
    stats: [
      { value: "Raw", label: "Small-batch natural stoneware" },
      { value: "Matte", label: "Tactile hand-finished glaze" },
      { value: "30d", label: "Safe delivery & easy returns" },
    ],
  },
};

export default function ProductBento({ product }) {
  const isMaraTote =
    !product || product.name?.toLowerCase().includes("mara leather tote");

  const config =
    product?.bento ||
    (isMaraTote ? defaultBento : categoryBento[product?.category]) ||
    defaultBento;

  const productName = product?.name || "Mara Leather Tote";
  const leftImage =
    product?.bento?.leftImage ||
    product?.gallery?.[1] ||
    product?.images?.[1] ||
    (isMaraTote ? "/images/tote-detail-2.jpg" : product?.image);

  const topImage =
    product?.bento?.topImage ||
    product?.gallery?.[2] ||
    product?.images?.[2] ||
    (isMaraTote ? "/images/tote-detail-1.jpg" : product?.image);

  const leftBg = product?.bento?.leftBg || (isMaraTote ? "#DFC8B0" : product?.bg || "#DFC8B0");
  const topBg = product?.bento?.topBg || (isMaraTote ? "#9E5A38" : product?.bg || "#9E5A38");
  const isSameImage = Boolean(leftImage && topImage && leftImage === topImage);
  const stats = config.stats || defaultBento.stats;

  return (
    <section className="w-full py-12 sm:py-16">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Eyebrow + Heading */}
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
            {config.eyebrow}
          </p>
          <h2 className="font-serif font-normal text-[40px] sm:text-[52px] leading-[1.05] tracking-tight text-[#111111]">
            {config.title}{" "}
            <span className="italic font-normal">{config.titleItalic}</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Left Tall Lifestyle Image */}
          <div
            className="lg:col-span-5 rounded-3xl overflow-hidden min-h-95 sm:min-h-120 lg:min-h-135"
            style={{ backgroundColor: leftBg }}
          >
            {leftImage && (
              <img
                src={leftImage}
                alt={`${productName} lifestyle`}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Right Column: Top Wide Texture Image + Bottom 3 Feature Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
            {/* Top Wide Detail Close-up */}
            <div
              className="rounded-3xl overflow-hidden h-55 sm:h-65 lg:h-70"
              style={{ backgroundColor: topBg }}
            >
              {topImage && (
                <img
                  src={topImage}
                  alt={`${productName} detail view`}
                  className={`w-full h-full object-cover ${
                    isSameImage ? "scale-125 object-center" : ""
                  }`}
                />
              )}
            </div>

            {/* Bottom 3 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 flex-1">
              {/* Card 1: Lime */}
              <div className="bg-[#C8F542] text-[#111111] rounded-3xl p-6 flex flex-col justify-between min-h-47.5 sm:min-h-60">
                <span className="font-serif font-normal text-[44px] sm:text-[50px] leading-none tracking-tight">
                  {stats[0]?.value}
                </span>
                <p className="text-xs sm:text-[13px] font-semibold leading-snug max-w-37.5">
                  {stats[0]?.label}
                </p>
              </div>

              {/* Card 2: Black */}
              <div className="bg-[#111111] text-white rounded-3xl p-6 flex flex-col justify-between min-h-47.5 sm:min-h-60">
                <span className="font-serif font-normal text-[44px] sm:text-[50px] leading-none tracking-tight">
                  {stats[1]?.value}
                </span>
                <p className="text-xs sm:text-[13px] font-medium text-white/90 leading-snug max-w-35">
                  {stats[1]?.label}
                </p>
              </div>

              {/* Card 3: White */}
              <div className="bg-white text-[#111111] border border-black/5 rounded-3xl p-6 flex flex-col justify-between min-h-47.5 sm:min-h-60">
                <span
                  className={`font-serif font-normal leading-none tracking-tight ${
                    stats[2]?.value === "∞"
                      ? "text-[50px] sm:text-[56px]"
                      : "text-[44px] sm:text-[50px]"
                  }`}
                >
                  {stats[2]?.value}
                </span>
                <p className="text-xs sm:text-[13px] font-semibold leading-snug max-w-35">
                  {stats[2]?.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}