import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LenisProvider } from "@/components/effects/lenis-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balasubramanian PG — BI Consultant & Data Strategist",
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
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/avenir-next-cyr"
        />
        <link
          rel="stylesheet"
          href="https://db.onlinewebfonts.com/c/b6539b6d3432c623d8d4f9cc2a29589e?family=Berlin+Sans+FB+Demi+Bold"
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
