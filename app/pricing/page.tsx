import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — Rule One Valuation",
  description: "Simple pricing for Rule One Valuation. Free to try, $5 to unlock forever.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#08090d" }}>
      {/* Nav */}
      <nav
        className="border-b sticky top-0 z-50 backdrop-blur-md"
        style={{ borderColor: "#181c28", background: "rgba(8,9,13,0.85)" }}
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="text-[15px] font-bold tracking-[-0.02em]"
            style={{ color: "#f4f7ff" }}
          >
            Rule One Valuation
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-[13px] font-medium" style={{ color: "#edf0f7" }}>
              Pricing
            </Link>
            <Link href="/privacy" className="text-[13px] font-medium" style={{ color: "#4e5870" }}>
              Privacy
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24">
        <h1
          className="text-3xl font-extrabold tracking-[-0.03em] mb-3 text-center"
          style={{ color: "#f4f7ff" }}
        >
          Simple pricing
        </h1>
        <p className="text-[15px] mb-14 text-center" style={{ color: "#4e5870" }}>
          Try it free. Pay once. Use forever.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl">
          {/* Free */}
          <div
            className="flex-1 rounded-xl p-6 flex flex-col gap-4"
            style={{ background: "#0f1117", border: "1px solid #181c28" }}
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-2" style={{ color: "#4e5870" }}>
                Free
              </p>
              <p className="text-[36px] font-extrabold tracking-[-0.04em]" style={{ color: "#f4f7ff" }}>
                $0
              </p>
            </div>
            <ul className="space-y-2 flex-1">
              <li className="text-[13px]" style={{ color: "#4e5870" }}>3 valuations to try it out</li>
              <li className="text-[13px]" style={{ color: "#4e5870" }}>Full formula, no limits on inputs</li>
            </ul>
            <button
              className="w-full py-[10px] rounded-[8px] text-[13px] font-semibold cursor-not-allowed opacity-40"
              style={{ border: "1px solid #181c28", color: "#edf0f7" }}
              disabled
            >
              Add to Chrome
            </button>
          </div>

          {/* Lifetime */}
          <div
            className="flex-1 rounded-xl p-6 flex flex-col gap-4"
            style={{ background: "#0f1117", border: "1px solid #4f8ef7" }}
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-2" style={{ color: "#4f8ef7" }}>
                Lifetime
              </p>
              <div className="flex items-baseline gap-2">
                <p className="text-[36px] font-extrabold tracking-[-0.04em]" style={{ color: "#f4f7ff" }}>
                  $5
                </p>
                <span className="text-[13px]" style={{ color: "#4e5870" }}>one time</span>
              </div>
            </div>
            <ul className="space-y-2 flex-1">
              <li className="text-[13px]" style={{ color: "#4e5870" }}>Unlimited valuations</li>
              <li className="text-[13px]" style={{ color: "#4e5870" }}>All current and future features</li>
              <li className="text-[13px]" style={{ color: "#4e5870" }}>No subscription, ever</li>
            </ul>
            <button
              className="w-full py-[10px] rounded-[8px] text-[13px] font-semibold cursor-not-allowed opacity-40"
              style={{ background: "#4f8ef7", color: "#ffffff" }}
              disabled
            >
              Unlock for $5
            </button>
          </div>
        </div>

        <p className="mt-8 text-[12px]" style={{ color: "#252b3b" }}>
          Coming to the Chrome Web Store soon
        </p>
      </main>

      <footer className="border-t py-8 px-6" style={{ borderColor: "#181c28" }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[12px]" style={{ color: "#252b3b" }}>
            Not affiliated with Phil Town, Rule One Investing, Yahoo Finance, or Robinhood.
          </span>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-[12px]" style={{ color: "#4e5870" }}>Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
