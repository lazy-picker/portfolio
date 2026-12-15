import type { Metadata, Viewport } from "next";
import "./globals.css";
import Background from "@/components/Background";
import ConfidentialIntro from "@/components/ConfidentialIntro";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import { profile } from "@/lib/data";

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
    <html lang="en">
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
