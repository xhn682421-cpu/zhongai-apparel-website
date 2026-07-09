import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Dumbbell,
  HeartPulse,
  ScanLine,
  Shirt,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "Seamless Underwear & Activewear Products",
  description:
    "Explore seamless underwear, women's panties, activewear, sports bras, and yoga wear for OEM/ODM and private label manufacturing in China.",
  alternates: {
    canonical: "/products",
    languages: { en: "/products", "zh-CN": "/zh/products" },
  },
};

const products = [
  {
    id: "seamless-underwear",
    name: "Seamless Underwear",
    description:
      "Seamless underwear programs for no-show, everyday, and private label basics.",
    application:
      "Everyday underwear, invisible underwear ranges, retail basics, and comfort-led underwear lines.",
    commonStyles:
      "No-show briefs, bonded edge styles, soft waistband underwear, and seamless basics.",
    customization:
      "Fabric composition, color, waistband, logo, wash label, and packaging.",
    customers: "Underwear brands, retailers, importers, and wholesalers.",
    photoLabel: "Product flat lay / showroom sample to be added",
    icon: ScanLine,
  },
  {
    id: "womens-panties",
    name: "Women's Panties",
    description:
      "Women's seamless panties developed for different rises, coverage, textures, and market positions.",
    application:
      "Private label panty programs, retail underwear capsules, wholesale basics, and sourcing projects.",
    commonStyles:
      "Briefs, hipsters, mid-rise, high-rise, laser-cut look, soft edge, and textured seamless panties.",
    customization:
      "Rise, coverage, knit structure, waistband, color, size grading, logo, wash label, and packing.",
    customers: "Private label underwear brands, retailers, importers, and wholesale programs.",
    photoLabel: "Panties flat lay / underwear showroom sample to be added",
    icon: Shirt,
  },
  {
    id: "sports-bra",
    name: "Sports Bras",
    description:
      "Seamless sports bra development for private label fitness and coordinated activewear ranges.",
    application:
      "Fitness collections, yoga studio programs, sports retail capsules, and activewear sets.",
    commonStyles:
      "Light to medium support bras, removable pads, racerback, longline, crop bra, and strappy designs.",
    customization:
      "Support structure, pads, straps, color, size, heat transfer logo, and labels.",
    customers: "Fitness brands, sports retailers, yoga brands, and wholesalers.",
    photoLabel: "Sports bra sample / showroom display to be added",
    icon: HeartPulse,
  },
  {
    id: "yoga-wear",
    name: "Yoga Wear",
    description:
      "Seamless yoga bras, leggings, shorts, and tops developed as individual styles or matching sets.",
    application:
      "Yoga wear programs, studio retail lines, training collections, and seasonal activewear launches.",
    commonStyles:
      "Yoga tops, leggings, biker shorts, crop tanks, long sleeves, and matching set directions.",
    customization:
      "Fabric handfeel, knit texture, colorways, size range, logo, and packing.",
    customers: "Yoga labels, studio lines, activewear buyers, and sourcing teams.",
    photoLabel: "Yoga wear set / model reference to be added",
    icon: Activity,
  },
  {
    id: "seamless-activewear",
    name: "Seamless Activewear Sets",
    description:
      "Seamless training collections including performance tops, leggings, shorts, and matching sets.",
    application:
      "Coordinated sportswear ranges, wholesale activewear drops, and brand collection development.",
    commonStyles:
      "Sports bra and leggings sets, shorts sets, training tops, contour-knit panels, and textured knits.",
    customization:
      "Knit zones, fabric blend, sizing, color, logo placement, labels, and packing.",
    customers: "Sportswear brands, product developers, importers, and distributors.",
    photoLabel: "Activewear set / coordinated sample photo to be added",
    icon: Dumbbell,
  },
  {
    id: "seamless-knit-tops",
    name: "Seamless Knit Tops",
    description:
      "Seamless knit tops for activewear, underwear-adjacent basics, and private label capsule ranges.",
    application:
      "Training tops, layering pieces, seamless basics, active lifestyle ranges, and sample development.",
    commonStyles:
      "Crop tops, tanks, short sleeves, long sleeves, ribbed textures, and body-mapped knit structures.",
    customization:
      "Style, knit structure, color, size grading, logo, wash label, and private label packing.",
    customers: "Activewear brands, underwear brands, private label buyers, and wholesale programs.",
    photoLabel: "Seamless knit top / showroom sample to be added",
    icon: Shirt,
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#f5efe5] py-16 text-[#211c18] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Product Range
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              Seamless apparel categories for private label manufacturing
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#6f655c]">
              Zhongai Apparel is a Yiwu-based seamless underwear and sportswear
              OEM/ODM manufacturer, supporting product development and bulk
              production for overseas brands, wholesalers, and sourcing teams.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-[#3b3029]"
              >
                Send Inquiry
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/oem-odm"
                className="inline-flex min-h-12 items-center justify-center border border-[#a99887] px-6 text-sm font-semibold text-[#2a231e] transition-colors hover:bg-[#e8ddcf]"
              >
                Get OEM/ODM Support
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <MotionReveal key={product.id} delay={index * 0.05}>
                  <article
                    id={product.id}
                    className="group flex min-h-[31rem] scroll-mt-28 flex-col overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] shadow-[0_12px_30px_rgba(54,43,34,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(54,43,34,0.1)]"
                  >
                    <div
                      className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#e6dbce] p-5"
                      role="img"
                      aria-label={`${product.name} image placeholder`}
                    >
                      <div className="absolute inset-3 border border-[#c4b5a5]" aria-hidden="true" />
                      <div className="absolute bottom-4 left-4 right-4 h-14 bg-[#d8cbbb]/70" aria-hidden="true" />
                      <span className="relative text-xs font-semibold text-[#77695d]">
                        PRODUCT / {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="relative size-10 text-[#302720]" strokeWidth={1.5} aria-hidden="true" />
                      <span className="relative max-w-[13rem] text-xs font-semibold leading-5 text-[#5f5349]">
                        {product.photoLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-xl font-semibold text-[#211c18]">
                        {product.name}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-[#6c6259]">
                        {product.description}
                      </p>
                      <div className="mt-5 space-y-4 border-t border-[#ddd2c6] pt-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                            Application
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">
                            {product.application}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                            Common Styles
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">
                            {product.commonStyles}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                            Buyer Type
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">
                            {product.customers}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                            Customizable Details
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">
                            {product.customization}
                          </p>
                        </div>
                      </div>
                      <p className="mt-5 border-t border-[#ddd2c6] pt-4 text-xs leading-5 text-[#7b7066]">
                        MOQ is reviewed by product type, color, size range, and
                        customization requirements.
                      </p>
                      <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-semibold text-[#302720]">
                        <Link
                          href={`/contact?product=${encodeURIComponent(product.name)}`}
                          className="inline-flex items-center gap-2"
                        >
                          Send Inquiry
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </Link>
                        <Link href={`#${product.id}`} className="text-[#75685d]">
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
