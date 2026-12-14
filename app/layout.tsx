import type { Metadata, Viewport } from "next";
import {
  Caveat,
  Cormorant_Garamond,
  EB_Garamond,
  IM_Fell_English_SC,
} from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";
import ConfidentialIntro from "@/components/ConfidentialIntro";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import { profile } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const fell = IM_Fell_English_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fell-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description:
    "The notebook of Aryan Patkar, a software engineer building rendering engines, embedded firmware and fast web applications.",
  keywords: [
    "Aryan Patkar",
    "software engineer",
    "C++",
    "Vulkan",
    "embedded",
    "portfolio",
    "notebook",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description:
      "Rendering engines in C++, firmware for microcontrollers, and web apps that feel alive.",
    type: "website",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Rendering engines in C++, firmware for microcontrollers, and web apps that feel alive.",
  },
};

export const viewport: Viewport = {
  themeColor: "#dfcca0",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ebGaramond.variable} ${caveat.variable} ${fell.variable}`}
    >
      <body className="font-sans">
        <ConfidentialIntro />
        <Background />
        <ScrollProgress />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
