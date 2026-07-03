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
    customers: "Underwear brands, retailers, and wholesalers",
    href: "/products#seamless-underwear",
    icon: ScanLine,
    code: "UNDERWEAR / 01",
  },
  {
    name: "Yoga Wear",
    description:
      "Seamless bras, leggings, shorts, and tops developed as individual styles or coordinated sets.",
    customers: "Yoga labels, studios, and sourcing teams",
    href: "/products#yoga-wear",
    icon: Activity,
    code: "YOGA / 02",
  },
  {
    name: "Sports Bras",
    description:
      "Custom seamless sports bras with options for structure, pads, straps, color, and branding.",
    customers: "Fitness and activewear brands",
    href: "/products#sports-bra",
    icon: HeartPulse,
    code: "SPORTS BRA / 03",
  },
  {
    name: "Activewear",
    description:
      "Seamless training collections including performance tops, leggings, shorts, and matching sets.",
    customers: "Sportswear buyers and product developers",
    href: "/products#seamless-activewear",
    icon: Dumbbell,
    code: "ACTIVEWEAR / 04",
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
                  className="group flex min-h-105 flex-col overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] shadow-[0_12px_30px_rgba(54,43,34,0.06)]"
                  whileHover={reduceMotion ? undefined : { y: -7 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#e6dbce] p-5">
                    <div className="absolute -right-10 -top-10 size-36 rounded-full border border-[#cabbab] opacity-70 transition-transform duration-300 group-hover:scale-110" />
                    <p className="relative text-xs font-semibold text-[#77695d]">
                      {category.code}
                    </p>
                    <Icon className="relative size-10 text-[#332a24]" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-semibold text-[#211c18]">
                      {category.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#6c6259]">
                      {category.description}
                    </p>
                    <p className="mt-5 border-t border-[#ddd2c6] pt-4 text-xs leading-5 text-[#776b60]">
                      {category.customers}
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
