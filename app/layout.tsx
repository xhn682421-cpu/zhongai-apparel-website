import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DocumentLanguage } from "@/components/layout/DocumentLanguage";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Seamless Underwear & Sportswear Manufacturer China | Diyuan Apparel",
    template: "%s | Diyuan Apparel",
  },
  description:
    "Diyuan Apparel is a Yiwu seamless underwear and sportswear manufacturer with 70 digital circular knitting machines and OEM/ODM support.",
  keywords: [
    "seamless underwear manufacturer",
    "seamless activewear manufacturer",
    "seamless apparel manufacturer",
    "sportswear manufacturer China",
    "OEM ODM seamless underwear",
    "private label underwear manufacturer",
    "Yiwu underwear factory",
    "AQL 2.5 quality control",
  ],
  alternates: {
    canonical: "/",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <DocumentLanguage />
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
