import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yessa Fazrya Winardi — Digital Marketing & Content Strategist",
  description:
    "Personal portfolio of Yessa Fazrya Winardi, Business Administration student at Telkom University specializing in digital marketing, social media management, content strategy, and growth campaigns.",
  keywords: [
    "Yessa Fazrya Winardi",
    "Digital Marketing",
    "Content Strategy",
    "Social Media Management",
    "Telkom University",
    "Portfolio",
    "Auto2000",
    "GenBI",
    "KPU FAST 2026",
  ],
  authors: [{ name: "Yessa Fazrya Winardi" }],
  openGraph: {
    title: "Yessa Fazrya Winardi — Digital Marketing & Content Strategist",
    description:
      "Data-driven digital marketing, social media management, and creative content strategy. 1067% Instagram impressions surge at Auto2000 & 12.5M+ TikTok views.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAFBFD] text-[#0F172A] font-sans selection:bg-[#0A3D7A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
