const features = [
  "Free shipping over $75",
  "30-day easy returns",
  "Carbon-neutral delivery",
  "Ethically made",
  "Pay in 4 interest-free",
];

export default function FeatureStrip() {
  return (
    <section className="w-full bg-[#C8F542] text-[#111111] py-3.5 sm:py-4 mt-4">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
          {features.map((item, index) => (
            <div key={item} className="flex items-center gap-6">
              <span>{item}</span>
              {index !== features.length - 1 && (
                <span className="text-xs leading-none" aria-hidden="true">
                  &#10022;
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}