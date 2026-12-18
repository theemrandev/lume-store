"use client";

import Link from "next/link";

const steps = [
  { id: 1, label: "Bag", href: "/cart" },
  { id: 2, label: "Information" },
  { id: 3, label: "Shipping" },
  { id: 4, label: "Payment" },
  { id: 5, label: "Review" },
];

export default function CheckoutHeader({ currentStep = 4, onStepClick }) {
  return (
    <header className="w-full border-b border-black/5">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="font-serif font-normal text-[28px] sm:text-[32px] leading-none tracking-tight text-[#111111] shrink-0"
        >
          lumé.
        </Link>

        {/* Center: 5-Step Progress Indicator */}
        <nav
          aria-label="Checkout progress"
          className="hidden md:flex items-center gap-2 lg:gap-3"
        >
          {steps.map((step, idx) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            const isLast = idx === steps.length - 1;

            const content = (
              <div className="flex items-center gap-2">
                {/* Step Circle */}
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 transition ${
                    isCompleted
                      ? "bg-[#111111] text-[#C8F542]"
                      : isActive
                      ? "bg-[#C8F542] text-[#111111]"
                      : "border border-black/15 text-[#767676] bg-transparent"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </span>

                {/* Step Label */}
                <span
                  className={`text-xs whitespace-nowrap ${
                    isActive
                      ? "font-semibold text-[#111111]"
                      : isCompleted
                      ? "font-medium text-[#111111]"
                      : "font-normal text-[#767676]"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );

            return (
              <div key={step.id} className="flex items-center gap-2 lg:gap-3">
                {step.href && isCompleted ? (
                  <Link href={step.href} className="hover:opacity-80 transition">
                    {content}
                  </Link>
                ) : onStepClick ? (
                  <button
                    type="button"
                    onClick={() => onStepClick(step.id)}
                    className="cursor-pointer hover:opacity-80 transition"
                  >
                    {content}
                  </button>
                ) : (
                  content
                )}

                {/* Connector Line */}
                {!isLast && (
                  <span
                    className={`w-6 lg:w-9 h-[1.5px] rounded-full ${
                      step.id < currentStep ? "bg-[#111111]" : "bg-black/10"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Secure Checkout Badge */}
        <div className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#111111] shrink-0">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>Secure checkout</span>
        </div>
      </div>

      {/* Mobile Compact Stepper */}
      <div className="md:hidden px-4 pb-3 flex items-center justify-between text-[11px] text-[#767676]">
        <span>
          Step <strong className="text-[#111111]">{currentStep}</strong> of 5
        </span>
        <span className="font-semibold text-[#111111]">
          {steps.find((s) => s.id === currentStep)?.label}
        </span>
      </div>
    </header>
  );
}