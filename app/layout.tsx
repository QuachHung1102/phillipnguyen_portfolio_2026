import type { Metadata } from "next";
import localFont from "next/font/local";
import ThanhDieuHuong from "@/components/ThanhDieuHuong";
import TiaLua from "@/components/effects/TiaLua";
import "./globals.css";

// full font files on purpose: Google's latin cut throws away the ↗ we use everywhere
const chuTieuDe = localFont({
  src: "./fonts/Bangers-Regular.woff2",
  variable: "--chu-tieu-de",
  weight: "400",
});

const chuNhan = localFont({
  src: [
    { path: "./fonts/SpaceMono-Regular.woff2", weight: "400" },
    { path: "./fonts/SpaceMono-Bold.woff2", weight: "700" },
  ],
  variable: "--chu-nhan",
});

const chuThan = localFont({
  src: "./fonts/DMSans.woff2",
  variable: "--chu-than",
  weight: "100 1000",
});

// DM Sans can't spell "Đà Nẵng" and Bangers has no →. Inter covers for both
const chuDuPhong = localFont({
  src: "./fonts/Inter-DuPhong.woff2",
  variable: "--chu-du-phong",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Phillip / Tung Nguyen",
    template: "%s · Phillip Nguyen",
  },
  description:
    "Tung Nguyen, or simply Phillip: a Vietnamese student into engineering, music and, above all, volleyball.",
};

export default function BoCucGoc({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chuTieuDe.variable} ${chuNhan.variable} ${chuThan.variable} ${chuDuPhong.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-nen font-than text-muc">
        <ThanhDieuHuong />
        {children}
        <TiaLua />
      </body>
    </html>
  );
}
