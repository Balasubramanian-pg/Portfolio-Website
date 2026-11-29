import type { Metadata } from "next";
import { Geist, Quicksand, Syne } from "next/font/google";
import { LenisProvider } from "@/components/effects/lenis-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balasubramanian PG | BI Consultant & Data Strategist",
  description:
    "Architecting scalable Power BI ecosystems, advanced SQL data models, and automated reporting pipelines that replace corporate guesswork with decisive executive strategy.",
  keywords: [
    "Business Intelligence",
    "Power BI",
    "SQL",
    "Python",
    "Data Analytics",
    "ADLS Gen2",
    "Data Strategy",
    "Balasubramanian PG",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${quicksand.variable} ${syne.variable} dark`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/avenir-next-cyr"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <TooltipProvider delayDuration={150}>
          <LenisProvider>{children}</LenisProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
