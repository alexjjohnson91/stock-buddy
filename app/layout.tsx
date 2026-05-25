import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rule One Valuation — Phil Town intrinsic value on Yahoo Finance",
  description:
    "Chrome extension that shows Rule One intrinsic (sticker) value and margin-of-safety buy price on any Yahoo Finance quote page. BUY / WATCH / AVOID in one click.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08090d] text-[#edf0f7]">
        {children}
      </body>
    </html>
  );
}
