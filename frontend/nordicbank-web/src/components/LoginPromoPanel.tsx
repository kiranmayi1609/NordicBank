

import { useEffect, useState } from "react";

const promotions = [
  {
    label: "BANKING, REIMAGINED",
    title: "A smarter way to manage your money.",
    description:
      "Experience simple, secure and effortless digital banking with NordicBank.",
    tag: "SMART BANKING",
    symbol: "✦",
    gradient: "from-[#10243A] via-[#174C60] to-[#0F766E]",
  },
  {
    label: "YOUR MONEY. YOUR GOALS.",
    title: "Make every financial decision count.",
    description:
      "Keep track of your accounts and discover a clearer way to manage your finances.",
    tag: "FINANCIAL FREEDOM",
    symbol: "↗",
    gradient: "from-[#282B58] via-[#485A91] to-[#8295C8]",
  },
  {
    label: "BUILT AROUND YOU",
    title: "Your banking experience, beautifully simplified.",
    description:
      "Enjoy a clean, modern banking experience designed around everyday life.",
    tag: "DIGITAL LIFESTYLE",
    symbol: "◇",
    gradient: "from-[#174C46] via-[#258477] to-[#79B9A5]",
  },
];

function LoginPromoPanel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % promotions.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const promo = promotions[active];

  function showPrevious() {
    setActive((current) =>
      (current - 1 + promotions.length) % promotions.length
    );
  }

  function showNext() {
    setActive((current) =>
      (current + 1) % promotions.length
    );
  }

  return (
    <section
      className={`relative hidden min-h-screen overflow-hidden bg-gradient-to-br ${promo.gradient} p-10 text-white transition-colors duration-700 lg:flex lg:flex-col lg:justify-between xl:p-14`}
    >
      {/* Decorative background circles */}
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 animate-float rounded-full border border-white/15" />

      <div className="pointer-events-none absolute -right-10 top-36 h-60 w-60 animate-float rounded-full border border-white/15 [animation-delay:1s]" />

      <div className="pointer-events-none absolute bottom-10 left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      {/* NordicBank logo */}
      <div className="relative z-10">
        <h1 className="text-3xl font-bold tracking-tight">
          Nordic<span className="text-teal-300">Bank</span>
        </h1>

        <p className="mt-2 text-xs tracking-[4px] text-white/60">
          DIGITAL BANKING
        </p>
      </div>

      {/* Promotional content */}
      <div
        key={active}
        className="relative z-10 max-w-xl animate-slide-up"
      >
        <p className="text-xs font-semibold tracking-[4px] text-teal-200">
          {promo.label}
        </p>

        <h2 className="mt-7 text-4xl font-bold leading-tight xl:text-6xl">
          {promo.title}
        </h2>

        <p className="mt-6 max-w-md text-base leading-7 text-white/75">
          {promo.description}
        </p>

        {/* Glass effect promotional card */}
        <div className="mt-12 flex max-w-sm items-center justify-between rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
          <div>
            <p className="text-xs tracking-widest text-white/60">
              NORDICBANK EXPERIENCE
            </p>

            <p className="mt-2 text-sm font-semibold">
              {promo.tag}
            </p>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
            {promo.symbol}
          </div>
        </div>
      </div>

      {/* Bottom navigation and slide controls */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <p className="text-xs text-white/50">
          © 2026 NordicBank · Demo experience
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous promotion"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/20"
          >
            ←
          </button>

          {promotions.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show promotion ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}

          <button
            type="button"
            onClick={showNext}
            aria-label="Next promotion"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/20"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default LoginPromoPanel;
