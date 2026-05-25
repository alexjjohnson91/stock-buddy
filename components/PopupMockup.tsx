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
}

const examples: MockData[] = [
  {
    ticker: "AAPL",
    currentPrice: "$211.45",
    sticker: "$148.20",
    buyPrice: "$74.10",
    futurePrice: "$383.50",
    cagr: "6.1%",
    indicator: "AVOID",
    growthRate: "9.0",
    pe: "31.2",
  },
  {
    ticker: "MSFT",
    currentPrice: "$422.18",
    sticker: "$510.40",
    buyPrice: "$255.20",
    futurePrice: "$1,320.10",
    cagr: "12.0%",
    indicator: "WATCH",
    growthRate: "14.0",
    pe: "35.8",
  },
  {
    ticker: "BRK.B",
    currentPrice: "$523.10",
    sticker: "$890.60",
    buyPrice: "$445.30",
    futurePrice: "$2,305.20",
    cagr: "16.0%",
    indicator: "BUY",
    growthRate: "15.5",
    pe: "22.1",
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
        className="w-[300px] rounded-xl shadow-2xl overflow-hidden"
        style={{
          background: "#08090d",
          border: "1px solid #181c28",
          boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px #181c28",
        }}
      >
        {/* Title bar chrome */}
        <div
          className="flex items-center gap-[6px] px-3 py-[10px] border-b"
          style={{ borderColor: "#181c28", background: "#0a0b10" }}
        >
          <span
            className="w-[10px] h-[10px] rounded-full"
            style={{ background: "#2a2d38" }}
          />
          <span
            className="w-[10px] h-[10px] rounded-full"
            style={{ background: "#2a2d38" }}
          />
          <span
            className="w-[10px] h-[10px] rounded-full"
            style={{ background: "#2a2d38" }}
          />
          <span
            className="ml-2 text-[10px] font-medium tracking-wide"
            style={{ color: "#4e5870" }}
          >
            Rule One Valuation
          </span>
        </div>

        {/* Popup body */}
        <div className="p-4">
          {/* Header row */}
          <div className="flex justify-between items-center mb-4">
            <span
              className="text-[22px] font-extrabold tracking-[-0.03em]"
              style={{ color: "#f4f7ff" }}
            >
              {d.ticker}
            </span>
            <span
              className="text-[15px] font-medium tabular-nums tracking-[-0.01em]"
              style={{ color: "#4e5870" }}
            >
              {d.currentPrice}
            </span>
          </div>

          {/* Chip */}
          <div className={`chip ${chipClass[d.indicator]} mb-4`}>
            {d.indicator}
          </div>

          {/* Values table */}
          <table className="w-full border-collapse mb-[14px]">
            <tbody>
              <tr>
                <th
                  className="text-left font-normal text-[11px] py-1"
                  style={{ color: "#4e5870" }}
                >
                  Intrinsic Value
                </th>
                <td
                  className="text-right tabular-nums text-[19px] font-bold tracking-[-0.03em] py-1"
                  style={{ color: "#f4f7ff" }}
                >
                  {d.sticker}
                </td>
              </tr>
              <tr>
                <th
                  className="text-left font-normal text-[11px] pt-1 pb-[2px]"
                  style={{ color: "#4e5870" }}
                >
                  MOS Buy Price
                </th>
                <td
                  className="text-right tabular-nums text-[16px] font-semibold pt-1 pb-[6px]"
                  style={{ color: "#c8cfe0" }}
                >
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
                <th
                  className="text-left font-normal text-[11px] py-1"
                  style={{ color: "#4e5870" }}
                >
                  Future Price (10yr)
                </th>
                <td
                  className="text-right tabular-nums text-[13px] font-medium py-1"
                  style={{ color: "#edf0f7" }}
                >
                  {d.futurePrice}
                </td>
              </tr>
              <tr>
                <th
                  className="text-left font-normal text-[11px] py-1"
                  style={{ color: "#4e5870" }}
                >
                  CAGR
                </th>
                <td
                  className="text-right tabular-nums text-[13px] font-medium py-1"
                  style={{ color: "#edf0f7" }}
                >
                  {d.cagr}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Input row */}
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
                  style={{
                    background: "#0f1117",
                    border: "1px solid #181c28",
                    color: "#edf0f7",
                  }}
                >
                  {d.growthRate}
                </div>
                <span
                  className="text-[12px] shrink-0"
                  style={{ color: "#4e5870" }}
                >
                  %
                </span>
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
                style={{
                  background: "#0f1117",
                  border: "1px solid #181c28",
                  color: "#edf0f7",
                }}
              >
                {d.pe}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            className="border-t pt-[10px] flex justify-between"
            style={{ borderColor: "#181c28" }}
          >
            <span
              className="text-[11px] font-medium cursor-pointer tracking-[0.01em] transition-colors"
              style={{ color: "#4e5870" }}
            >
              See the math
            </span>
            <span
              className="text-[11px] font-medium cursor-pointer tracking-[0.01em] transition-colors"
              style={{ color: "#4e5870" }}
            >
              Settings
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
