import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Rule One Valuation",
  description: "Privacy policy for the Rule One Valuation Chrome extension.",
};

export default function PrivacyPage() {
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
          <Link
            href="/"
            className="text-[15px] font-bold tracking-[-0.02em] transition-colors"
            style={{ color: "#f4f7ff" }}
          >
            Rule One Valuation
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-[13px] font-medium transition-colors" style={{ color: "#4e5870" }}>
              Pricing
            </Link>
            <Link href="/" className="text-[13px] font-medium transition-colors" style={{ color: "#4e5870" }}>
              ← Back
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-6 py-16">
          <h1
            className="text-3xl font-extrabold tracking-[-0.03em] mb-2"
            style={{ color: "#f4f7ff" }}
          >
            Privacy Policy
          </h1>
          <p className="text-[13px] mb-10" style={{ color: "#4e5870" }}>
            Rule One Valuation Chrome Extension &mdash; Last updated May 17, 2026
          </p>

          <p className="text-[14px] leading-relaxed mb-10" style={{ color: "#4e5870" }}>
            Rule One Valuation (&ldquo;the extension&rdquo;) does not collect,
            transmit, or share any personal data.
          </p>

          <div className="space-y-10">
            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3 pb-3 border-b"
                style={{ color: "#4e5870", borderColor: "#181c28" }}
              >
                Data stored on your device
              </h2>
              <p className="text-[14px] leading-relaxed" style={{ color: "#4e5870" }}>
                The extension saves three user-configured settings to Chrome&apos;s
                sync storage: your minimum acceptable rate of return (MARR), the
                number of projection years, and your margin of safety percentage.
                These values never leave your browser except to sync across your
                own Chrome profiles via your existing Google account — the
                extension has no server of its own.
              </p>
            </section>

            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3 pb-3 border-b"
                style={{ color: "#4e5870", borderColor: "#181c28" }}
              >
                Network requests
              </h2>
              <p className="text-[14px] leading-relaxed" style={{ color: "#4e5870" }}>
                When you open the popup on a Yahoo Finance or Robinhood quote
                page, the extension fetches publicly available financial data
                (EPS, analyst growth estimates, PE ratio) directly from Yahoo
                Finance&apos;s API on your behalf. No request is routed through any
                developer-owned server. No data from those responses is stored
                beyond the current browser session.
              </p>
            </section>

            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3 pb-3 border-b"
                style={{ color: "#4e5870", borderColor: "#181c28" }}
              >
                Permissions
              </h2>
              <div className="space-y-3">
                <div
                  className="rounded-lg p-4"
                  style={{
                    background: "#0f1117",
                    border: "1px solid #181c28",
                  }}
                >
                  <p
                    className="text-[13px] font-semibold mb-1"
                    style={{ color: "#edf0f7" }}
                  >
                    activeTab
                  </p>
                  <p className="text-[13px] leading-relaxed" style={{ color: "#4e5870" }}>
                    Reads the ticker symbol from the page you are viewing to
                    pre-fill the popup.
                  </p>
                </div>
                <div
                  className="rounded-lg p-4"
                  style={{
                    background: "#0f1117",
                    border: "1px solid #181c28",
                  }}
                >
                  <p
                    className="text-[13px] font-semibold mb-1"
                    style={{ color: "#edf0f7" }}
                  >
                    storage
                  </p>
                  <p className="text-[13px] leading-relaxed" style={{ color: "#4e5870" }}>
                    Saves your three calculator settings locally and across your
                    own Chrome profiles.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3 pb-3 border-b"
                style={{ color: "#4e5870", borderColor: "#181c28" }}
              >
                Third parties
              </h2>
              <p className="text-[14px] leading-relaxed" style={{ color: "#4e5870" }}>
                The extension does not integrate analytics, advertising, or any
                third-party SDK. It has no affiliation with Yahoo Finance,
                Robinhood, or Phil Town / Rule One Investing.
              </p>
            </section>

            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3 pb-3 border-b"
                style={{ color: "#4e5870", borderColor: "#181c28" }}
              >
                Contact
              </h2>
              <p className="text-[14px] leading-relaxed" style={{ color: "#4e5870" }}>
                Questions? Email{" "}
                <a
                  href="mailto:alexjjohnson91@gmail.com"
                  className="transition-colors"
                  style={{ color: "#4f8ef7" }}
                >
                  alexjjohnson91@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-6" style={{ borderColor: "#181c28" }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[12px]" style={{ color: "#252b3b" }}>
            Not affiliated with Phil Town, Rule One Investing, Yahoo Finance, or
            Robinhood.
          </span>
          <Link
            href="/"
            className="text-[12px] transition-colors"
            style={{ color: "#4e5870" }}
          >
            ← Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
