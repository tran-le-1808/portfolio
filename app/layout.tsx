import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Be_Vietnam_Pro({
  variable: "--font-sans-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-vn",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Lê Đình Bảo Trân — Fullstack Developer",
  description:
    "Portfolio of Lê Đình Bảo Trân, a Fullstack Developer in Đà Nẵng working with Next.js, NestJS, React Native, Laravel and MongoDB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
