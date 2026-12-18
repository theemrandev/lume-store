import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — lumé.",
  description:
    "How lumé collects, stores, and handles information across browsing, orders, newsletter signups, and support inquiries.",
};

const LAST_UPDATED = "December 19, 2026";

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    paragraphs: [
      "This Privacy Policy explains how lumé Studio (“lumé”, “we”, “us”) handles information when you browse our store, use our shopping bag, subscribe to our newsletter, or contact our care team.",
      "Note: This storefront currently runs as a frontend demo. Cart items, wishlist selections, product reviews, promo codes, and newsletter preferences are stored locally in your browser rather than sent to a live backend database.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information you provide",
    paragraphs: [
      "In a live storefront configuration, the following details may be collected when you interact with specific features:",
    ],
    bullets: [
      "Newsletter signup: your email address (currently saved in your browser under lume_newsletter_email to remember your LUME15 welcome code).",
      "Checkout & gift cards: contact details, recipient name/email, shipping address, and delivery notes entered during ordering.",
      "Support, returns & careers forms: your name, email, order reference, topic, and message content. These forms currently generate a local demo summary only.",
      "Product reviews: ratings and comments you choose to submit on product pages.",
    ],
  },
  {
    id: "how-used",
    title: "3. How information is used",
    paragraphs: [
      "Information is generally used to keep the storefront working smoothly and respond to your requests:",
    ],
    bullets: [
      "Save items in your bag, wishlist, and recently entered promo codes across page refreshes.",
      "Prepare order confirmations, shipping estimates, and return or exchange support.",
      "Apply newsletter discounts such as LUME15 and remember your opt-in status.",
      "Respond to sizing, warranty, press, or customer care inquiries sent to hello@lume.store.",
    ],
  },
  {
    id: "browser-storage",
    title: "4. Cookies & local storage",
    paragraphs: [
      "This site uses browser localStorage and standard storage controls to keep essential storefront state working without requiring a login. You can review or update optional preferences anytime on our Cookie Policy page.",
    ],
    link: { label: "Manage cookie preferences", href: "/cookies" },
  },
  {
    id: "third-party",
    title: "5. Sharing & external links",
    paragraphs: [
      "We do not sell your personal information. In a production store, limited data is typically shared with payment processors, shipping carriers, or email providers strictly to fulfill orders and send updates.",
      "Links to social platforms (Instagram, TikTok, Pinterest, YouTube) take you to external services governed by their own privacy policies.",
    ],
  },
  {
    id: "retention-rights",
    title: "6. Retention & your choices",
    paragraphs: [
      "Because this demo stores preferences in your browser, you can clear them anytime by removing site data in your browser settings.",
      "Depending on where you live, you may also have rights to request access to, correction of, or deletion of personal information held by a live service. Reach out to us to ask about any data request.",
    ],
  },
  {
    id: "contact",
    title: "7. Privacy contact",
    paragraphs: [
      "If you have questions about this policy or want to unsubscribe or clear your details, contact lumé Studio at hello@lume.store or call +1 (555) 014-2026 (Mon–Sun · 8am–10pm).",
    ],
    link: { label: "Go to Contact page", href: "/contact" },
  },
];

export default function PrivacyPage() {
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
          <span className="text-[#111111] font-medium">Privacy Policy</span>
        </nav>

        {/* Page Heading */}
        <div className="bg-white rounded-[28px] border border-black/5 p-7 sm:p-11 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
                Legal &middot; Updated {LAST_UPDATED}
              </span>
              <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-3">
                Privacy <span className="italic font-normal">policy</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#767676] max-w-135">
                Plain-language notes on what information lumé handles, how
                browser storage keeps your bag and wishlist working, and how to
                reach us with questions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/terms"
                className="bg-[#FAF9F6] border border-black/10 hover:bg-[#F4F1EB] text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
              >
                Terms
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
            <nav aria-label="Privacy policy sections" className="space-y-1.5">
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
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#555555]">
                    {section.bullets.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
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
                  Questions?
                </p>
                <h2 className="font-serif font-normal text-2xl sm:text-3xl leading-tight">
                  Ask our team about{" "}
                  <span className="italic font-normal">your data</span>
                </h2>
              </div>
              <a
                href="mailto:hello@lume.store"
                className="inline-flex items-center justify-center self-start sm:self-auto bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition shrink-0"
              >
                hello@lume.store
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
