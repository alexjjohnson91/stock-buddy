"use client";

import { useState } from "react";

type Indicator = "BUY" | "WATCH" | "AVOID";

interface MockData {
  ticker: string;
  currentPrice: string;
  sticker: string;
  buyPrice: string;
  futurePrice: string;
  cagr: string;
  indicator: Indicator;
  growthRate: string;
  pe: string;
  futurePE: string;
}

const examples: MockData[] = [
  {
    ticker: "AAPL",
    currentPrice: "$211.45",
    sticker: "$72.68",
    buyPrice: "$36.34",
    futurePrice: "$294.03",
    cagr: "3.4%",
    indicator: "AVOID",
    growthRate: "9.0",
    pe: "31.2",
    futurePE: "18.0",
  },
  {
    ticker: "AMZN",
    currentPrice: "$185.00",
    sticker: "$256.16",
    buyPrice: "$128.08",
    futurePrice: "$1,036.29",
    cagr: "18.8%",
    indicator: "WATCH",
    growthRate: "18.0",
    pe: "40.0",
    futurePE: "36.0",
  },
  {
    ticker: "GOOGL",
    currentPrice: "$175.00",
    sticker: "$410.23",
    buyPrice: "$205.11",
    futurePrice: "$1,659.61",
    cagr: "25.2%",
    indicator: "BUY",
    growthRate: "25.0",
    pe: "22.0",
    futurePE: "22.0",
  },
];

const chipClass: Record<Indicator, string> = {
  BUY: "chip-buy",
  WATCH: "chip-watch",
  AVOID: "chip-avoid",
};

export function PopupMockup() {
  const [activeIdx, setActiveIdx] = useState(2);
  const d = examples[activeIdx];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Tab row */}
      <div className="flex gap-2">
        {examples.map((ex, i) => (
          <button
            key={ex.ticker}
            onClick={() => setActiveIdx(i)}
            className={`px-3 py-1 rounded-md text-[12px] font-semibold tracking-wide transition-colors duration-150 ${
              i === activeIdx
                ? "bg-[#181c28] text-[#edf0f7]"
                : "text-[#4e5870] hover:text-[#edf0f7]"
            }`}
          >
            {ex.ticker}
          </button>
        ))}
      </div>

      {/* Popup shell */}
      <div
        className="w-[300px] rounded-xl overflow-hidden"
        style={{
          background: "#08090d",
          border: "1px solid #181c28",
          boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px #181c28",
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-[6px] px-3 py-[10px] border-b"
          style={{ borderColor: "#181c28", background: "#0a0b10" }}
        >
          <span className="w-[10px] h-[10px] rounded-full" style={{ background: "#2a2d38" }} />
          <span className="w-[10px] h-[10px] rounded-full" style={{ background: "#2a2d38" }} />
          <span className="w-[10px] h-[10px] rounded-full" style={{ background: "#2a2d38" }} />
          <span className="ml-2 text-[10px] font-medium tracking-wide" style={{ color: "#4e5870" }}>
            Rule One Valuation
          </span>
        </div>

        {/* Body */}
        <div className="p-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-[22px] font-extrabold tracking-[-0.03em]" style={{ color: "#f4f7ff" }}>
              {d.ticker}
            </span>
            <span className="text-[15px] font-medium tabular-nums tracking-[-0.01em]" style={{ color: "#4e5870" }}>
              {d.currentPrice}
            </span>
          </div>

          {/* Chip */}
          <div className={`chip ${chipClass[d.indicator]} mb-4`}>{d.indicator}</div>

          {/* Values table */}
          <table className="w-full border-collapse mb-[14px]">
            <tbody>
              <tr>
                <th className="text-left font-normal text-[11px] py-1" style={{ color: "#4e5870" }}>
                  Intrinsic Value
                </th>
                <td className="text-right tabular-nums text-[19px] font-bold tracking-[-0.03em] py-1" style={{ color: "#f4f7ff" }}>
                  {d.sticker}
                </td>
              </tr>
              <tr>
                <th className="text-left font-normal text-[11px] pt-1 pb-[2px]" style={{ color: "#4e5870" }}>
                  MOS Buy Price
                </th>
                <td className="text-right tabular-nums text-[16px] font-semibold pt-1 pb-[6px]" style={{ color: "#c8cfe0" }}>
                  {d.buyPrice}
                </td>
              </tr>
              <tr>
                <th
                  className="text-left font-normal text-[11px] pt-[10px] pb-1 border-t"
                  style={{ color: "#4e5870", borderColor: "#181c28" }}
                >
                  Current Price
                </th>
                <td
                  className="text-right tabular-nums text-[13px] font-medium pt-[10px] pb-1 border-t"
                  style={{ color: "#edf0f7", borderColor: "#181c28" }}
                >
                  {d.currentPrice}
                </td>
              </tr>
              <tr>
                <th className="text-left font-normal text-[11px] py-1" style={{ color: "#4e5870" }}>
                  Future Price (10yr)
                </th>
                <td className="text-right tabular-nums text-[13px] font-medium py-1" style={{ color: "#edf0f7" }}>
                  {d.futurePrice}
                </td>
              </tr>
              <tr>
                <th className="text-left font-normal text-[11px] py-1" style={{ color: "#4e5870" }}>
                  CAGR
                </th>
                <td className="text-right tabular-nums text-[13px] font-medium py-1" style={{ color: "#edf0f7" }}>
                  {d.cagr}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Input row (static display) */}
          <div className="flex gap-[10px] mb-2">
            <div className="flex-1">
              <label
                className="block text-[10px] font-semibold tracking-[0.08em] uppercase mb-[5px]"
                style={{ color: "#4e5870" }}
              >
                Growth Rate
              </label>
              <div className="flex items-center gap-[5px]">
                <div
                  className="flex-1 rounded-[6px] px-[9px] py-[6px] text-[13px] font-medium tabular-nums"
                  style={{ background: "#0f1117", border: "1px solid #181c28", color: "#edf0f7" }}
                >
                  {d.growthRate}
                </div>
                <span className="text-[12px] shrink-0" style={{ color: "#4e5870" }}>%</span>
              </div>
            </div>
            <div className="flex-1">
              <label
                className="block text-[10px] font-semibold tracking-[0.08em] uppercase mb-[5px]"
                style={{ color: "#4e5870" }}
              >
                PE Ratio
              </label>
              <div
                className="rounded-[6px] px-[9px] py-[6px] text-[13px] font-medium tabular-nums"
                style={{ background: "#0f1117", border: "1px solid #181c28", color: "#edf0f7" }}
              >
                {d.pe}
              </div>
            </div>
          </div>

          <div className="text-[10px] mb-3 tracking-[0.02em]" style={{ color: "#252b3b" }}>
            PE used: {d.futurePE}
          </div>

          {/* Footer */}
          <div className="border-t pt-[10px] flex justify-between" style={{ borderColor: "#181c28" }}>
            <span className="text-[11px] font-medium tracking-[0.01em]" style={{ color: "#4e5870" }}>
              See the math
            </span>
            <span className="text-[11px] font-medium tracking-[0.01em]" style={{ color: "#4e5870" }}>
              Settings
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
