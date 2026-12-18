import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions — lumé.",
  description:
    "Terms covering pricing, promo codes, gift cards, shipping, returns, warranties, and use of the lumé storefront.",
};

const LAST_UPDATED = "December 19, 2026";

const sections = [
  {
    id: "agreement",
    title: "1. Using this site",
    paragraphs: [
      "By browsing or interacting with the lumé Studio storefront (“lumé”), you agree to these Terms & Conditions.",
      "Please note that this storefront currently operates as a frontend preview: checkout submissions, order tracking samples, return drafts, and contact forms run locally for demonstration rather than processing live charges or shipments.",
    ],
  },
  {
    id: "products-pricing",
    title: "2. Products, pricing & promos",
    paragraphs: [
      "All prices are displayed in US Dollars (USD $). We work to keep product photos, stock counts, dimensions, and pricing accurate, though minor variations in color or measurements can happen across screens and production batches.",
      "Promotional codes such as LUME15 (15% off via newsletter signup) are subject to eligibility rules shown in your shopping bag and may be updated or discontinued for future orders.",
    ],
  },
  {
    id: "gift-cards",
    title: "3. Gift cards",
    paragraphs: [
      "Digital and printed lumé gift cards are offered in values from $10 to $1,000, carry no expiration date or maintenance fees, and are redeemable across our online store.",
      "Gift cards are non-refundable and cannot be exchanged for cash except where required by applicable law.",
    ],
    link: { label: "View Gift cards", href: "/gift-cards" },
  },
  {
    id: "shipping-delivery",
    title: "4. Shipping & delivery",
    paragraphs: [
      "Standard shipping is free on qualifying orders with a subtotal of $150 or more. Standard delivery typically arrives within about 5 business days after dispatch (excluding weekends and holidays); express 2-day options are shown at checkout.",
      "Delivery dates shown on product pages are estimates rather than guaranteed arrival dates. For cross-border orders, applicable duties or taxes may be calculated at checkout based on destination.",
    ],
    link: { label: "Read Shipping & delivery", href: "/shipping" },
  },
  {
    id: "returns-warranty",
    title: "5. Returns, exchanges & warranty",
    paragraphs: [
      "Eligible unworn, unused items in their original packaging can be returned or exchanged free of charge within 30 days of delivery. After inspection, refunds typically reach your original payment method within 5–7 business days.",
      "Every lumé product includes a 2-year warranty covering manufacturing defects, excluding normal wear, misuse, or improper storage.",
    ],
    link: { label: "View Returns & exchanges", href: "/returns" },
  },
  {
    id: "content-ip",
    title: "6. Site content & reviews",
    paragraphs: [
      "All lumé branding, typography, editorial copy, product photography, and interface designs belong to lumé Studio or their respective licensors and may not be reused commercially without permission.",
      "When submitting a product review or message, you agree not to post unlawful, abusive, or misleading content.",
    ],
  },
  {
    id: "liability-updates",
    title: "7. Changes & liability",
    paragraphs: [
      "We may update these terms as features, shipping policies, or legal requirements evolve. Changes apply going forward from the updated date shown at the top of this page.",
      "To the extent permitted by applicable law, lumé is not liable for indirect or consequential damages arising from use of this storefront.",
    ],
  },
  {
    id: "contact",
    title: "8. Contact information",
    paragraphs: [
      "Questions regarding these terms can be sent to hello@lume.store or +1 (555) 014-2026 (Mon–Sun · 8am–10pm).",
    ],
    link: { label: "Contact support", href: "/contact" },
  },
];

export default function TermsPage() {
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
          <span className="text-[#111111] font-medium">
            Terms &amp; Conditions
          </span>
        </nav>

        {/* Page Heading */}
        <div className="bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                Legal &middot; Updated {LAST_UPDATED}
              </span>
              <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-3">
                Terms &amp; <span className="italic font-normal">conditions</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#767676] max-w-135">
                Clear ground rules covering pricing, gift cards, $150+ free
                shipping, 30-day returns, and our 2-year warranty.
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
                href="/cookies"
                className="bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content + Sticky Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white rounded-3xl border border-black/5 p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-3">
              On this page
            </p>
            <nav aria-label="Terms sections" className="space-y-1.5">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium text-[#555555] hover:bg-[#FAF9F6] hover:text-[#111111] transition"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-8 space-y-5">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 bg-white rounded-3xl border border-black/5 p-6 sm:p-8"
              >
                <h2 className="font-serif font-normal text-2xl sm:text-3xl leading-tight text-[#111111] mb-3">
                  {section.title}
                </h2>
                <div className="space-y-3 text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {section.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
                {section.link && (
                  <div className="mt-4 pt-2">
                    <Link
                      href={section.link.href}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 transition"
                    >
                      <span>{section.link.label}</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                )}
              </article>
            ))}

            {/* Bottom CTA */}
            <div className="bg-[#111111] text-white rounded-[28px] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-1.5">
                  Need clarification?
                </p>
                <h2 className="font-serif font-normal text-2xl sm:text-3xl leading-tight">
                  Visit our{" "}
                  <span className="italic font-normal">help center</span>
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/help"
                  className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
                >
                  Help center
                </Link>
                <Link
                  href="/faq"
                  className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
                >
                  FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}