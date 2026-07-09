import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Beaker,
  Cog,
  Factory,
  Images,
  ScanLine,
  Scissors,
  Shirt,
  Tags,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "Yiwu Seamless Underwear Factory",
  description:
    "Explore Zhongai Apparel, a Yiwu-based seamless underwear and sportswear OEM/ODM manufacturer with 70 digital circular seamless knitting machines.",
  alternates: {
    canonical: "/factory",
    languages: { en: "/factory", "zh-CN": "/zh/factory" },
  },
};

const facilities = [
  {
    title: "70 Digital Circular Seamless Knitting Machines",
    description:
      "The knitting setup supports seamless underwear and sportswear development and bulk production.",
    icon: Cog,
  },
  {
    title: "Factory Workshop",
    description:
      "Workshop operations connect knitting, garment preparation, finishing, and packing review.",
    icon: Factory,
  },
  {
    title: "Cutting & Sewing",
    description:
      "Cutting, sewing, and garment construction support styles that require finishing beyond the knitted body.",
    icon: Scissors,
  },
  {
    title: "Heat Transfer Logo / Wash Label Support",
    description:
      "Branding support helps prepare private label products to confirmed logo and label requirements.",
    icon: Tags,
  },
  {
    title: "Laboratory & Washing Equipment",
    description:
      "Laboratory and washing equipment support sample review, material checking, and production preparation.",
    icon: Beaker,
  },
  {
    title: "Needle Detection",
    description:
      "Needle detection is part of final checking before packing and shipment preparation.",
    icon: ScanLine,
  },
  {
    title: "Underwear Showroom",
    description:
      "The underwear showroom helps buyers review sample constructions, textures, and product directions.",
    icon: Shirt,
  },
  {
    title: "Sportswear Showroom",
    description:
      "Sports bras, yoga wear, activewear, and seamless knit tops can be reviewed as development references.",
    icon: Images,
  },
];

const evidencePoints = [
  {
    label: "Seamless knitting",
    value: "70 digital circular seamless knitting machines",
    detail:
      "Supports seamless underwear, panties, sports bras, yoga wear, and activewear development.",
  },
  {
    label: "Garment processing",
    value: "Cutting, sewing, finishing, and packing preparation",
    detail:
      "Helps complete styles that require garment construction beyond the seamless knitted body.",
  },
  {
    label: "Private label support",
    value: "Heat transfer logo and wash label support",
    detail:
      "Useful for brand programs that need logo placement, care labels, and packaging confirmation.",
  },
  {
    label: "Review areas",
    value: "Underwear showroom and sportswear showroom",
    detail:
      "Supports buyer review of sample directions, fabric handfeel, structures, and category planning.",
  },
];

const photoPlaceholders = [
  {
    title: "Factory exterior / entrance",
    note: "Use a real exterior or entrance photo to show the Yiwu factory presence.",
    className: "min-h-96 lg:col-span-7 lg:row-span-2",
    tone: "bg-[#d5c8b7] text-[#211c18]",
  },
  {
    title: "Seamless knitting workshop",
    note: "Replace with digital circular seamless knitting machine photos.",
    className: "min-h-60 lg:col-span-5",
    tone: "bg-[#f0e7da] text-[#211c18]",
  },
  {
    title: "Cutting and sewing",
    note: "Use real cutting, sewing, or garment finishing workflow photos.",
    className: "min-h-60 lg:col-span-3",
    tone: "bg-[#302720] text-[#f7f1e7]",
  },
  {
    title: "Logo / wash label support",
    note: "Use heat transfer logo, wash label, or private label detail photos.",
    className: "min-h-60 lg:col-span-2",
    tone: "bg-[#b9a58f] text-[#211c18]",
  },
  {
    title: "Underwear showroom",
    note: "Use real underwear showroom or sample display photography.",
    className: "min-h-60 lg:col-span-3",
    tone: "bg-[#302720] text-[#f7f1e7]",
  },
  {
    title: "Sportswear showroom",
    note: "Use sports bra, yoga wear, and activewear sample photos.",
    className: "min-h-60 lg:col-span-2",
    tone: "bg-[#b9a58f] text-[#211c18]",
  },
];

export default function FactoryPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#211b17] py-16 text-[#f7f1e7] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">
              Yiwu Production Base
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              Factory capability for seamless underwear and sportswear
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#cfc3b5]">
              Zhongai Apparel is a Yiwu-based seamless underwear and sportswear
              OEM/ODM manufacturer, combining digital circular seamless
              knitting with garment processing, branding support, inspection,
              laboratory support, and OEM/ODM coordination.
            </p>
            <Link
              href="/quality-control"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#b9aa9a] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-white/10"
            >
              View Quality Control
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <h2 className="text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              Production facilities and support processes
            </h2>
            <p className="text-base leading-7 text-[#6f655c]">
              The factory workflow covers seamless knitting, garment processing,
              finishing, inspection, and packaging preparation. Dyeing and
              finishing support is coordinated through qualified production
              partners based on order requirements.
            </p>
          </MotionReveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-4">
            {evidencePoints.map((point, index) => (
              <MotionReveal key={point.label} delay={index * 0.04}>
                <article className="border border-[#bdae9d] bg-[#e8ddcf] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#817163]">
                    {point.label}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-[#211c18]">
                    {point.value}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#6c6259]">
                    {point.detail}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <MotionReveal key={facility.title} delay={index * 0.04}>
                  <article className="group min-h-64 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(54,43,34,0.09)]">
                    <div className="flex items-center justify-between">
                      <Icon className="size-5 text-[#302720]" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#9a8a79]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-semibold text-[#211c18]">
                      {facility.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#6c6259]">
                      {facility.description}
                    </p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#211b17] py-16 text-[#f7f1e7] sm:py-24">
        <div className="site-container">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">
              Real Factory Visuals
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
              Photo areas ready for workshop, showroom, and machine images
            </h2>
          </MotionReveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
            {photoPlaceholders.map((item, index) => (
              <MotionReveal key={item.title} className={item.className} delay={index * 0.06}>
                <div
                  className={`group relative flex h-full min-h-[inherit] flex-col justify-between overflow-hidden border border-white/10 p-6 ${item.tone}`}
                  role="img"
                  aria-label={`${item.title} photo placeholder`}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_45%,rgba(0,0,0,0.08))]" />
                  <span className="relative z-10 w-fit border border-current/20 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] opacity-70">
                    Photo placeholder
                  </span>
                  <div className="relative z-10 mt-20">
                    <p className="text-xl font-semibold">{item.title}</p>
                    <p className="mt-2 max-w-sm text-sm leading-6 opacity-75">
                      {item.note}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
