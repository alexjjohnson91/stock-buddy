import Link from "next/link";
import { PopupMockup } from "@/components/PopupMockup";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#08090d" }}>
      {/* Nav */}
      <nav
        className="border-b sticky top-0 z-50 backdrop-blur-md"
        style={{
          borderColor: "#181c28",
          background: "rgba(8,9,13,0.85)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span
            className="text-[15px] font-bold tracking-[-0.02em]"
            style={{ color: "#f4f7ff" }}
          >
            Rule One Valuation
          </span>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-[13px] font-medium transition-colors" style={{ color: "#4e5870" }}>
              Pricing
            </Link>
            <Link href="/privacy" className="text-[13px] font-medium transition-colors" style={{ color: "#4e5870" }}>
              Privacy
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-20">
            {/* Left: copy */}
            <div className="flex-1 text-center md:text-left">
              <div
                className="inline-flex items-center gap-2 mb-6 px-3 py-[5px] rounded-full text-[11px] font-semibold tracking-widest uppercase"
                style={{
                  background: "#0f1117",
                  border: "1px solid #181c28",
                  color: "#4e5870",
                }}
              >
                Chrome Extension
              </div>
              <h1
                className="text-4xl md:text-5xl font-extrabold tracking-[-0.04em] leading-[1.1] mb-5"
                style={{ color: "#f4f7ff" }}
              >
                Phil Town intrinsic value,{" "}
                <span style={{ color: "#4f8ef7" }}>
                  right on Yahoo Finance
                </span>
              </h1>
              <p
                className="text-[17px] leading-relaxed mb-8 max-w-md"
                style={{ color: "#4e5870" }}
              >
                Rule One Valuation applies the Rule One formula to any quote
                page — sticker price, margin-of-safety buy price, and a BUY /
                WATCH / AVOID signal in one click. No spreadsheet required.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <button
                  className="px-6 py-[11px] rounded-[8px] text-[14px] font-semibold cursor-not-allowed opacity-50"
                  style={{ background: "#4f8ef7", color: "#ffffff" }}
                  title="Coming to Chrome Web Store soon"
                  disabled
                >
                  Add to Chrome — Free
                </button>
              </div>
              <p className="mt-3 text-[12px]" style={{ color: "#252b3b" }}>
                Coming to the Chrome Web Store soon
              </p>
            </div>

            {/* Right: popup mockup */}
            <div className="flex-shrink-0">
              <PopupMockup />
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: "#181c28" }} />

        {/* Features */}
        <section className="max-w-5xl mx-auto px-6 py-20">
          <h2
            className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-10 text-center"
            style={{ color: "#4e5870" }}
          >
            What it does
          </h2>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ background: "#181c28" }}
          >
            {features.map((f) => (
              <div key={f.title} className="p-6" style={{ background: "#08090d" }}>
                <div className="text-[22px] mb-3">{f.icon}</div>
                <h3
                  className="text-[14px] font-semibold mb-2"
                  style={{ color: "#f4f7ff" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-[13px] leading-relaxed"
                  style={{ color: "#4e5870" }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: "#181c28" }} />

        {/* The Math */}
        <section className="max-w-5xl mx-auto px-6 py-20">
          <div className="max-w-2xl mx-auto">
            <h2
              className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3"
              style={{ color: "#4e5870" }}
            >
              The Math
            </h2>
            <h3
              className="text-2xl font-bold tracking-[-0.03em] mb-6"
              style={{ color: "#f4f7ff" }}
            >
              Phil Town&apos;s Rule One formula, step by step
            </h3>
            <p
              className="text-[14px] leading-relaxed mb-8"
              style={{ color: "#4e5870" }}
            >
              Growth rate and PE are pulled in automatically from public market
              data. Override either field to test your own assumptions. Hit{" "}
              <span className="font-medium" style={{ color: "#edf0f7" }}>
                &quot;See the math&quot;
              </span>{" "}
              for a full breakdown of every step.
            </p>
            <div
              className="rounded-xl p-6 font-mono text-[13px] leading-[2]"
              style={{
                background: "#0f1117",
                border: "1px solid #181c28",
                color: "#cbd5e1",
              }}
            >
              {mathLines.map((line) => (
                <div key={line.label}>
                  <span
                    style={{
                      color: "#64748b",
                      display: "inline-block",
                      minWidth: "160px",
                    }}
                  >
                    {line.label}
                  </span>
                  <span style={{ color: line.highlight ? "#4f8ef7" : "#4e5870" }}>
                    {line.expr}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px]" style={{ color: "#4e5870" }}>
              Defaults: MARR = 15%, projection = 10 years, MOS = 50%. All
              configurable in Settings.
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: "#181c28" }} />

        {/* Signal legend */}
        <section className="max-w-5xl mx-auto px-6 py-20">
          <h2
            className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-10 text-center"
            style={{ color: "#4e5870" }}
          >
            The signal
          </h2>
          <div className="flex flex-col sm:flex-row gap-px" style={{ background: "#181c28" }}>
            <div className="flex-1 p-6" style={{ background: "#08090d" }}>
              <div className="chip chip-buy mb-4">BUY</div>
              <p className="text-[13px] leading-relaxed" style={{ color: "#4e5870" }}>
                Current price is at or below the margin-of-safety buy price — a
                50% discount to intrinsic value.
              </p>
            </div>
            <div className="flex-1 p-6" style={{ background: "#08090d" }}>
              <div className="chip chip-watch mb-4">WATCH</div>
              <p className="text-[13px] leading-relaxed" style={{ color: "#4e5870" }}>
                Trading between MOS buy price and sticker price — fairly valued.
                Watch for a better entry.
              </p>
            </div>
            <div className="flex-1 p-6" style={{ background: "#08090d" }}>
              <div className="chip chip-avoid mb-4">AVOID</div>
              <p className="text-[13px] leading-relaxed" style={{ color: "#4e5870" }}>
                Current price exceeds intrinsic value — overvalued at current
                growth assumptions.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: "#181c28" }} />

        {/* Privacy blurb */}
        <section className="max-w-5xl mx-auto px-6 py-20">
          <div className="max-w-xl mx-auto text-center">
            <h2
              className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3"
              style={{ color: "#4e5870" }}
            >
              Privacy
            </h2>
            <h3
              className="text-2xl font-bold tracking-[-0.03em] mb-4"
              style={{ color: "#f4f7ff" }}
            >
              No data leaves your browser
            </h3>
            <p
              className="text-[14px] leading-relaxed mb-6"
              style={{ color: "#4e5870" }}
            >
              The extension pulls in public market data on your behalf — nothing
              is routed through our servers. Your three settings are stored
              locally via Chrome sync. No analytics, no tracking.
            </p>
            <Link
              href="/privacy"
              className="text-[13px] font-medium transition-colors"
              style={{ color: "#4f8ef7" }}
            >
              Read the full privacy policy →
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-6" style={{ borderColor: "#181c28" }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[12px]" style={{ color: "#252b3b" }}>
            Not affiliated with Phil Town, Rule One Investing, Yahoo Finance, or
            Robinhood.
          </span>
          <div className="flex gap-5">
            <Link
              href="/privacy"
              className="text-[12px] transition-colors"
              style={{ color: "#4e5870" }}
            >
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: "⚡",
    title: "Instant valuation",
    body: "Open the popup on any Yahoo Finance or Robinhood quote page and see intrinsic value immediately — no copy-paste, no spreadsheet.",
  },
  {
    icon: "🎯",
    title: "BUY / WATCH / AVOID",
    body: "One clear signal tells you where the current price sits relative to intrinsic value and your margin of safety.",
  },
  {
    icon: "🔢",
    title: "Override assumptions",
    body: "Growth rate and PE are pulled in automatically. Edit either field to stress-test different scenarios on the fly.",
  },
  {
    icon: "📐",
    title: "See the math",
    body: "Every formula step is shown in full — PE cap, future EPS, discounting back at your MARR, and the MOS buy price.",
  },
  {
    icon: "⚙️",
    title: "Configurable defaults",
    body: "MARR, projection years, and margin of safety are all adjustable in Settings. Your choices sync across Chrome profiles.",
  },
  {
    icon: "🔒",
    title: "No data collected",
    body: "Uses only public market data. Nothing stored on any server. No analytics, no tracking.",
  },
];

const mathLines = [
  { label: "futurePE", expr: "= min(historicalPE, 2 × growth × 100)", highlight: false },
  { label: "futureEPS", expr: "= EPS × (1 + growth)^years", highlight: false },
  { label: "futurePrice", expr: "= futureEPS × futurePE", highlight: false },
  { label: "sticker", expr: "= futurePrice ÷ (1 + MARR)^years", highlight: false },
  { label: "buyPrice", expr: "= sticker × (1 − MOS)", highlight: true },
];
