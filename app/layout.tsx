import type { Metadata } from "next";
import {
  Red_Hat_Display,
  Radio_Canada_Big,
  Source_Code_Pro,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { RevealObserver } from "./components/RevealObserver";
import { PageTransition } from "./components/PageTransition";

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const radioCanadaBig = Radio_Canada_Big({
  variable: "--font-radio-canada-big",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Motive | (Energy + Connectivity) ^ Intelligence",
    template: "%s | Motive",
  },
  description:
    "Motive is the integrated solutions partner that connects energy, connectivity, and intelligence under one roof.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${redHatDisplay.variable} ${radioCanadaBig.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-motive-orange selection:text-ink-inverse"
      >
        <RevealObserver />
        <SiteHeader />
        <main id="top" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
