import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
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
  title: {
    default: "Diyuan Apparel | Seamless Underwear & Sportswear Manufacturer",
    template: "%s | Diyuan Apparel",
  },
  description:
    "Yiwu-based seamless underwear and sportswear manufacturer with 70 digital circular seamless knitting machines and OEM/ODM support.",
  keywords: [
    "seamless underwear manufacturer",
    "seamless activewear manufacturer",
    "OEM seamless apparel",
    "Yiwu seamless apparel factory",
    "private label underwear manufacturer",
    "Diyuan Apparel",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
