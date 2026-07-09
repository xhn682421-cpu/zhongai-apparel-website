"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowUpRight, Dumbbell, HeartPulse, ScanLine } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const productCategories = [
  {
    name: "Seamless Underwear",
    description:
      "Comfort-led seamless panties for no-show, everyday, and private label underwear programs.",
    styles: "No-show panties, briefs, mid-rise, high-rise, bonded edge options.",
    customers: "Suitable for underwear brands, retailers, importers, and wholesalers.",
    customization: "Fabric, color, waistband, logo, wash label, and packaging options.",
    href: "/products#seamless-underwear",
    icon: ScanLine,
    code: "UNDERWEAR / 01",
    photoLabel: "Product flat lay / showroom sample to be added",
  },
  {
    name: "Yoga Wear",
    description:
      "Seamless bras, leggings, shorts, and tops developed as individual styles or coordinated sets.",
    styles: "Yoga bras, leggings, shorts, crop tops, long sleeves, and sets.",
    customers: "Suitable for yoga labels, studio lines, and activewear sourcing teams.",
    customization: "Fabric handfeel, colorways, size range, logo placement, and packing.",
    href: "/products#yoga-wear",
    icon: Activity,
    code: "YOGA / 02",
    photoLabel: "Yoga set sample / model reference to be added",
  },
  {
    name: "Sports Bras",
    description:
      "Custom seamless sports bras with options for structure, pads, straps, color, and branding.",
    styles: "Light to medium support bras, removable pads, racerback, longline fits.",
    customers: "Suitable for fitness brands, sports retailers, and private label programs.",
    customization: "Support for pads, straps, support level, logo, label, and packaging.",
    href: "/products#sports-bra",
    icon: HeartPulse,
    code: "SPORTS BRA / 03",
    photoLabel: "Sports bra sample photo to be added",
  },
  {
    name: "Activewear",
    description:
      "Seamless training collections including performance tops, leggings, shorts, and matching sets.",
    styles: "Training tops, leggings, biker shorts, seamless sets, and knit tops.",
    customers: "Suitable for sportswear buyers, product developers, and wholesalers.",
    customization: "Fabric structure, color, size grading, logo, care label, and packing.",
    href: "/products#seamless-activewear",
    icon: Dumbbell,
    code: "ACTIVEWEAR / 04",
    photoLabel: "Activewear set / showroom sample to be added",
  },
];

export function ProductCategories() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="product-categories"
      className="scroll-mt-6 bg-[#faf6ef] py-20 sm:py-28"
      aria-labelledby="products-title"
    >
      <div className="site-container">
        <MotionReveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Product Focus"
            title="Seamless categories built for brand programs"
            description="Core underwear and sportswear categories can be developed around your target market, product references, and private label requirements."
          />
          <Link
            href="/products"
            className="inline-flex w-fit items-center gap-2 border-b border-[#382f28] pb-1 text-sm font-semibold text-[#382f28]"
          >
            View full product range
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </MotionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <MotionReveal key={category.name} delay={index * 0.06}>
                <motion.article
                  className="group flex min-h-[37rem] flex-col overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] shadow-[0_12px_30px_rgba(54,43,34,0.06)]"
                  whileHover={reduceMotion ? undefined : { y: -7 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <div
                    className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#e6dbce] p-5"
                    role="img"
                    aria-label={`${category.name} future product photo placeholder`}
                  >
                    <div className="absolute inset-3 border border-[#c4b5a5]" aria-hidden="true" />
                    <div className="absolute bottom-4 left-4 right-4 h-12 bg-[#d8cbbb]/70" aria-hidden="true" />
                    <div className="absolute -right-10 -top-10 size-36 rounded-full border border-[#cabbab] opacity-70 transition-transform duration-300 group-hover:scale-110" />
                    <p className="relative text-xs font-semibold text-[#77695d]">
                      {category.code}
                    </p>
                    <Icon className="relative size-10 text-[#332a24]" strokeWidth={1.5} aria-hidden="true" />
                    <p className="relative max-w-[12rem] text-xs font-semibold leading-5 text-[#5f5349]">
                      {category.photoLabel}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-semibold text-[#211c18]">
                      {category.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#6c6259]">
                      {category.description}
                    </p>
                    <div className="mt-5 space-y-4 border-t border-[#ddd2c6] pt-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                          Common Styles
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#776b60]">
                          {category.styles}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                          Suitable Buyers
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#776b60]">
                          {category.customers}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                          Customizable
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#776b60]">
                          {category.customization}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 border-t border-[#ddd2c6] pt-4 text-xs leading-5 text-[#7b7066]">
                      MOQ is reviewed by product type, color, size range, and
                      customization requirements.
                    </p>
                    <Link
                      href={category.href}
                      className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#302720]"
                    >
                      View Details
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
