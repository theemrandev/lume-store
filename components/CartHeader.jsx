import Link from "next/link";

export default function CartHeader({
  itemCount = 3,
  subtotal = 250,
  freeShippingThreshold = 150,
}) {
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const unlocked = remaining === 0;

  return (
    <section className="w-full pt-8 pb-6 sm:pt-10 sm:pb-8">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Left: Back Link + Heading */}
          <div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#111111]/80 hover:text-[#111111] transition mb-3"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Continue shopping</span>
            </Link>

            <h1 className="font-serif font-normal text-[46px] sm:text-[58px] lg:text-[64px] leading-none tracking-tight text-[#111111]">
              Your bag <span className="italic font-normal">({itemCount})</span>
            </h1>
          </div>

          {/* Right: Free Express Shipping Card */}
          <div className="w-full md:w-[340px] lg:w-[380px] bg-white rounded-[20px] p-4 sm:p-5 border border-black/5 shadow-xs">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-7 h-7 rounded-full bg-[#C8F542] text-[#111111] flex items-center justify-center shrink-0">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <p className="text-xs sm:text-[13px] font-medium text-[#111111]">
                {unlocked
                  ? "You've unlocked free express shipping!"
                  : `Add $${remaining.toFixed(0)} more for free express shipping`}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C8F542] rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
