import Link from "next/link";

export const metadata = {
  title: "Shipping & Delivery — lumé.",
  description:
    "Shipping speeds, free standard delivery over $150, processing timelines, and tracking details for lumé orders.",
};

const FREE_SHIPPING_THRESHOLD = 150;

const shippingHighlights = [
  {
    label: "Free standard",
    value: `Over $${FREE_SHIPPING_THRESHOLD}`,
    detail: "Automatically applied in your bag once your subtotal qualifies.",
  },
  {
    label: "Delivery window",
    value: "~5 business days",
    detail: "Excludes weekends and public holidays; live estimate on product pages.",
  },
  {
    label: "Order updates",
    value: "Tracked dispatch",
    detail: "Tracking link sent by email as soon as your parcel leaves our studio.",
  },
];

const shippingMethods = [
  {
    method: "Standard shipping",
    timeframe: "3–5 business days",
    cost: `Free over $${FREE_SHIPPING_THRESHOLD} · otherwise calculated at checkout`,
    notes: "Default option across most everyday orders.",
  },
  {
    method: "Express 2-day",
    timeframe: "2 business days",
    cost: "Calculated at checkout",
    notes: "Available when you need pieces sooner.",
  },
  {
    method: "Printed gift cards",
    timeframe: "3–5 business days",
    cost: `Free over $${FREE_SHIPPING_THRESHOLD} · otherwise calculated at checkout`,
    notes: "Mailed in a recycled-cotton sleeve ready to gift.",
  },
  {
    method: "E-gift cards",
    timeframe: "Instant or scheduled",
    cost: "Free",
    notes: "Delivered digitally to the recipient’s email.",
  },
];

const policyCards = [
  {
    title: "Processing & cutoff",
    body: "Orders placed on business days are usually packed and dispatched within 24 hours. Weekend or holiday orders enter the queue on the next business day.",
  },
  {
    title: "Address updates",
    body: "Need to correct a shipping address? Email hello@lume.store within an hour of checkout so our team can try to update it before dispatch.",
  },
  {
    title: "International orders",
    body: "Cross-border rates, delivery estimates, and any applicable duties or taxes are calculated at checkout based on your destination.",
  },
  {
    title: "Lost or damaged parcels",
    body: "If an order arrives damaged or tracking stalls longer than expected, reach out with your order number and photos so we can help sort out a replacement.",
  },
];

export default function ShippingPage() {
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
          <Link href="/help" className="hover:text-[#111111] transition">
            Help
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">
            Shipping &amp; delivery
          </span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Delivery guide
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Shipping &amp; <span className="italic font-normal">delivery</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-125">
              Clear timelines, free standard shipping on orders over $
              {FREE_SHIPPING_THRESHOLD}, and simple tracking from our studio to
              your door.
            </p>
          </div>

          <Link
            href="/track-order"
            className="inline-flex items-center justify-center self-start sm:self-auto bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Track an order
          </Link>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {shippingHighlights.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#767676] mb-2">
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

        {/* Shipping Methods Table */}
        <div className="bg-white rounded-[28px] border border-black/5 p-6 sm:p-8 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <h2 className="font-serif font-normal text-[32px] sm:text-[38px] leading-none tracking-tight text-[#111111]">
              Delivery <span className="italic font-normal">options</span>
            </h2>
            <p className="text-xs text-[#767676]">
              Timelines are estimated in business days after dispatch.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
              <thead>
                <tr className="border-b border-black/10 text-[#767676]">
                  <th className="py-3 pr-4 font-semibold whitespace-nowrap">
                    Option
                  </th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">
                    Est. timeframe
                  </th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">
                    Cost
                  </th>
                  <th className="py-3 pl-4 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-[#111111]">
                {shippingMethods.map((row) => (
                  <tr key={row.method}>
                    <td className="py-4 pr-4 font-semibold whitespace-nowrap">
                      {row.method}
                    </td>
                    <td className="py-4 px-4 text-[#555555] whitespace-nowrap">
                      {row.timeframe}
                    </td>
                    <td className="py-4 px-4 text-[#555555]">{row.cost}</td>
                    <td className="py-4 pl-4 text-[#555555]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Policy Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {policyCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
            >
              <h3 className="text-base font-semibold text-[#111111] mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-125">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Need help with a parcel?
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Follow your package or{" "}
              <span className="italic font-normal">talk to us</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65">
              Mon&ndash;Sun &middot; 8am&ndash;10pm &middot; hello@lume.store
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/track-order"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Track order
            </Link>
            <Link
              href="/returns"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Returns &amp; exchanges
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center text-xs sm:text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 px-2 py-2 transition"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}