"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";

const filterCategories = ["All", "Style guide", "Craft", "Living", "Design"];

function pickProduct(category, fallbackIndex = 0) {
  return (
    products.find((item) => item.category === category) ||
    products[fallbackIndex] ||
    products[0] ||
    null
  );
}

const apparelProduct = pickProduct("Apparel", 0);
const bagProduct = pickProduct("Bags", 1);
const homeProduct = pickProduct("Home", 2);
const footwearProduct = pickProduct("Footwear", 3);
const audioProduct = pickProduct("Audio", 4);
const watchProduct = pickProduct("Watches", 5);

const featuredStory = {
  id: "the-linen-edit",
  category: "Style guide",
  date: "Dec 12, 2026",
  readTime: "5 min read",
  title: "The Linen Edit:",
  italicTitle: "5 ways to wear it",
  excerpt:
    "Breathable silhouettes designed to move from early mornings to late dinners without losing their quiet structure.",
  image: "/images/shop-style-guide.jpg",
  bg: "#CFC6B8",
  author: "Lumé Editorial",
  product: apparelProduct,
  paragraphs: [
    "Good linen softens every time you wear it, which makes it one of the easiest fabrics to anchor a year-round wardrobe. The key is keeping proportions relaxed and layering textures instead of overthinking color.",
    "Start with one well-cut shirt or trouser in a natural neutral, then adjust the mood with footwear, leather accessories, or knitwear depending on where the day takes you.",
  ],
  tips: [
    "Wear it open as a light overshirt over a fitted cotton tee for weekend errands.",
    "Half-tuck the front hem into straight trousers to sharpen the silhouette for work.",
    "Pair washed oatmeal tones with caramel leather to keep the palette warm and cohesive.",
    "Roll the sleeves just below the elbow for an effortless drape in warmer weather.",
    "Layer under structured wool or trench outerwear when temperatures drop.",
  ],
};

const journalStories = [
  {
    id: "everyday-carry",
    category: "Craft",
    date: "Dec 5, 2026",
    readTime: "4 min read",
    title: "Inside our favorite everyday carry",
    italicTitle: "",
    excerpt:
      "How thoughtful strap geometry, pebbled textures, and clean interior pockets keep daily commutes light and organized.",
    image: bagProduct?.image || "/images/product-tote.jpg",
    bg: bagProduct?.bg || "#DFC8B0",
    author: "Studio Notes",
    product: bagProduct,
    paragraphs: [
      "An everyday bag earns its place quietly: it has to hold a laptop, bottle, and daily essentials without collapsing out of shape or digging into your shoulder halfway through the day.",
      "Look for softly structured bases, reinforced stitching at the anchor points, and interiors that keep small items separated without adding unnecessary hardware weight.",
    ],
    tips: [
      "Store leather bags stuffed lightly with tissue so the gussets keep their shape.",
      "Wipe off surface dust weekly with a dry microfiber cloth.",
      "Keep heavy accessories near the base for better weight balance.",
    ],
  },
  {
    id: "slow-mornings-home",
    category: "Living",
    date: "Nov 28, 2026",
    readTime: "3 min read",
    title: "Quiet corners: styling tactile pieces at home",
    italicTitle: "",
    excerpt:
      "Simple shifts in texture, natural light, and negative space can make everyday shelves feel noticeably calmer.",
    image: homeProduct?.image || "/images/shop-style-guide.jpg",
    bg: homeProduct?.bg || "#E8DFD3",
    author: "Lumé Editorial",
    product: homeProduct,
    paragraphs: [
      "Rooms rarely need more objects—they usually just need fewer pieces with better texture. Stoneware, matte wood, and woven textiles absorb harsh glare and warm up minimalist layouts immediately.",
      "Group items in odd numbers and leave generous space around each piece so silhouettes read clearly from across the room.",
    ],
    tips: [
      "Balance tall vessels next to low stacked books for quiet visual rhythm.",
      "Place glazed ceramics where side light hits them in the late afternoon.",
      "Rotate stems or branches seasonally to keep shelves feeling fresh.",
    ],
  },
  {
    id: "daily-footwear",
    category: "Style guide",
    date: "Nov 19, 2026",
    readTime: "4 min read",
    title: "Finding a daily pair with zero break-in time",
    italicTitle: "",
    excerpt:
      "What to check in cushioning, upper breathability, and sole profile before committing to an all-day walking shoe.",
    image: footwearProduct?.image || "/images/shop-style-guide.jpg",
    bg: footwearProduct?.bg || "#E5E0D7",
    author: "Product Team",
    product: footwearProduct,
    paragraphs: [
      "Comfort comes from more than soft foam. A supportive heel counter, breathable lining, and balanced forefoot flex determine whether a shoe still feels light after eight hours on your feet.",
      "Minimalist colorways also stretch further across outfits—moving easily between denim, relaxed tailoring, and travel wear.",
    ],
    tips: [
      "Try shoes later in the day when feet are slightly wider from walking.",
      "Air pairs out between consecutive wears so linings dry fully.",
      "Spot-clean midsoles right away to keep crisp edges looking new.",
    ],
  },
  {
    id: "focused-audio",
    category: "Design",
    date: "Nov 11, 2026",
    readTime: "5 min read",
    title: "Building a calmer workspace on the move",
    italicTitle: "",
    excerpt:
      "From balanced sound profiles to long-wear cushion comfort, small audio upgrades change how deep work feels.",
    image: audioProduct?.image || "/images/shop-style-guide.jpg",
    bg: audioProduct?.bg || "#DDD9D1",
    author: "Studio Notes",
    product: audioProduct,
    paragraphs: [
      "Cafe chatter and commute hum drain concentration faster than most people realize. Reliable noise cancellation turns almost any table into a quiet corner without pushing listening volume higher.",
      "Comfort matters just as much as clarity: clamping force, breathable earpads, and fast switching between devices keep long sessions effortless.",
    ],
    tips: [
      "Keep moderate volume paired with passive isolation to reduce ear fatigue.",
      "Switch ambient mode on briefly when walking near busy crossings.",
      "Store headphones flat in a protective pouch to preserve cushion shape.",
    ],
  },
  {
    id: "minimal-watches",
    category: "Design",
    date: "Nov 3, 2026",
    readTime: "3 min read",
    title: "Less dial, more character: enduring timepieces",
    italicTitle: "",
    excerpt:
      "Why slim cases, legible indexes, and supple straps outlast seasonal trends year after year.",
    image: watchProduct?.image || "/images/shop-style-guide.jpg",
    bg: watchProduct?.bg || "#E2DDD2",
    author: "Lumé Editorial",
    product: watchProduct,
    paragraphs: [
      "A restrained dial never feels dated. When unnecessary complications are stripped away, case proportions, brushed finishes, and hand geometry carry the entire design.",
      "Choose a case thickness that slips easily under cuffs and a strap that develops subtle patina with everyday wear.",
    ],
    tips: [
      "Avoid direct water exposure on leather straps to extend their lifespan.",
      "Swap strap tones between warm brown and matte black to shift formality.",
      "Wipe the crystal gently after wear to keep smudges off the dial.",
    ],
  },
];

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedStory, setSelectedStory] = useState(null);

  const visibleStories =
    activeCategory === "All"
      ? journalStories
      : journalStories.filter((story) => story.category === activeCategory);

  useEffect(() => {
    if (!selectedStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedStory(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedStory]);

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
          <span className="text-[#111111] font-medium">Journal</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Editorial notes
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              The <span className="italic font-normal">journal</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-115">
              Style guides, material stories, and quiet notes on building a
              longer-lasting everyday wardrobe and home.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-white border border-black/10 hover:bg-[#F4F2ED] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Explore collection
          </Link>
        </div>

        {/* Featured Story Card */}
        <article
          onClick={() => setSelectedStory(featuredStory)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedStory(featuredStory);
            }
          }}
          className="group grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden bg-white border border-black/5 mb-12 cursor-pointer"
        >
          <div
            className="lg:col-span-7 relative aspect-4/3 lg:aspect-auto lg:min-h-105 overflow-hidden"
            style={{ backgroundColor: featuredStory.bg }}
          >
            <img
              src={featuredStory.image}
              alt={`${featuredStory.title} ${featuredStory.italicTitle}`}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <span className="absolute top-5 left-5 bg-[#C8F542] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full">
              Featured story
            </span>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#767676] mb-4">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#111111]">
                  {featuredStory.category}
                </span>
                <span>&middot;</span>
                <span>{featuredStory.date}</span>
                <span>&middot;</span>
                <span>{featuredStory.readTime}</span>
              </div>

              <h2 className="font-serif font-normal text-[36px] sm:text-[44px] leading-[1.06] tracking-tight text-[#111111] mb-4">
                {featuredStory.title}
                <br />
                <span className="italic font-normal">
                  {featuredStory.italicTitle}
                </span>
              </h2>

              <p className="text-xs sm:text-sm leading-relaxed text-[#555555]">
                {featuredStory.excerpt}
              </p>
            </div>

            <div className="inline-flex items-center gap-3 self-start bg-[#C8F542] group-hover:bg-[#bceb34] text-[#111111] text-xs font-semibold pl-4 pr-1.5 py-1.5 rounded-full transition">
              <span>Read the story</span>
              <span className="w-7 h-7 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center">
                <svg
                  width="13"
                  height="13"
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
            </div>
          </div>
        </article>

        {/* Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-serif font-normal text-3xl text-[#111111]">
            Latest <span className="italic font-normal">stories</span>
          </h2>

          <div className="flex flex-wrap items-center gap-1.5">
            {filterCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? "bg-[#111111] text-white"
                      : "bg-white text-[#111111] border border-black/10 hover:bg-[#F4F2ED]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stories Grid */}
        {visibleStories.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-black/5">
            <p className="font-serif font-normal text-2xl text-[#111111] mb-2">
              No stories in this category yet
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-2 bg-[#111111] text-white text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
            >
              Show all stories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleStories.map((story) => (
              <article
                key={story.id}
                onClick={() => setSelectedStory(story)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedStory(story);
                  }
                }}
                className="group bg-white rounded-3xl border border-black/5 overflow-hidden flex flex-col cursor-pointer"
              >
                <div
                  className="relative aspect-4/3 overflow-hidden"
                  style={{ backgroundColor: story.bg }}
                >
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#111111] text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                    {story.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[11px] text-[#767676] mb-2.5">
                    <span>{story.date}</span>
                    <span>&middot;</span>
                    <span>{story.readTime}</span>
                  </div>

                  <h3 className="font-serif font-normal text-2xl leading-snug text-[#111111] mb-2.5 group-hover:underline underline-offset-4">
                    {story.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#555555] mb-5">
                    {story.excerpt}
                  </p>

                  <div className="mt-auto pt-3 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-[#111111]">
                    <span>Read article</span>
                    <span className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA Strip */}
        <div className="mt-16 bg-[#111111] text-white rounded-[28px] p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Curated pieces
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight">
              Seen something you{" "}
              <span className="italic font-normal">liked</span>?
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
          >
            Shop the full collection
          </Link>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedStory(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF9F6] rounded-[28px] w-full max-w-190 max-h-[90vh] overflow-y-auto border border-black/10 shadow-xl"
          >
            {/* Modal Image */}
            <div
              className="relative aspect-video overflow-hidden"
              style={{ backgroundColor: selectedStory.bg }}
            >
              <img
                src={selectedStory.image}
                alt={`${selectedStory.title} ${selectedStory.italicTitle || ""}`.trim()}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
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
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#767676] mb-3">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#111111]">
                  {selectedStory.category}
                </span>
                <span>&middot;</span>
                <span>{selectedStory.author}</span>
                <span>&middot;</span>
                <span>{selectedStory.date}</span>
                <span>&middot;</span>
                <span>{selectedStory.readTime}</span>
              </div>

              <h2
                id="journal-modal-title"
                className="font-serif font-normal text-3xl sm:text-4xl leading-tight text-[#111111] mb-4"
              >
                {selectedStory.title}{" "}
                {selectedStory.italicTitle && (
                  <span className="italic font-normal">
                    {selectedStory.italicTitle}
                  </span>
                )}
              </h2>

              <div className="space-y-4 text-sm leading-relaxed text-[#444444] mb-6">
                {selectedStory.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              {selectedStory.tips?.length > 0 && (
                <div className="bg-white rounded-[20px] p-5 sm:p-6 border border-black/5 mb-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#767676] mb-3">
                    Quick notes
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#333333]">
                    {selectedStory.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#C8F542] text-[#111111] text-[10px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Linked Product */}
              {selectedStory.product && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-[20px] p-4 border border-black/5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-16 h-16 rounded-xl overflow-hidden shrink-0"
                      style={{ backgroundColor: selectedStory.product.bg }}
                    >
                      <img
                        src={selectedStory.product.image}
                        alt={selectedStory.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#767676]">
                        Featured piece
                      </p>
                      <p className="text-sm font-semibold text-[#111111] truncate">
                        {selectedStory.product.name}
                      </p>
                      <p className="text-xs text-[#555555]">
                        ${selectedStory.product.price}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/product/${selectedStory.product.id}`}
                    onClick={() => setSelectedStory(null)}
                    className="inline-flex items-center justify-center self-start sm:self-auto bg-[#111111] hover:bg-black/85 text-white text-xs font-medium px-5 py-2.5 rounded-full transition shrink-0"
                  >
                    View product
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
