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
    secondaryId: "womens-panties",
    name: "Seamless Panties / No-show Underwear",
    description:
      "Comfort-led seamless panties for no-show, everyday, and private label underwear programs.",
    application:
      "Everyday underwear, invisible underwear ranges, retail basics, and private label panty programs.",
    commonStyles:
      "Briefs, hipsters, mid-rise, high-rise, bonded edge, laser-cut look, and soft waistband options.",
    customization:
      "Fabric composition, color, waistband, logo, wash label, and packaging.",
    customers: "Underwear brands, retailers, importers, and wholesalers.",
    icon: ScanLine,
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
    icon: HeartPulse,
  },
  {
    id: "yoga-wear",
    name: "Yoga Tops / Leggings / Shorts",
    description:
      "Seamless yoga bras, leggings, shorts, and tops developed as individual styles or matching sets.",
    application:
      "Yoga wear programs, studio retail lines, training collections, and seasonal activewear launches.",
    commonStyles:
      "Yoga tops, leggings, biker shorts, crop tanks, long sleeves, and matching set directions.",
    customization:
      "Fabric handfeel, knit texture, colorways, size range, logo, and packing.",
    customers: "Yoga labels, studio lines, activewear buyers, and sourcing teams.",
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
                      className="flex aspect-[4/3] flex-col justify-between bg-[#e6dbce] p-5"
                      role="img"
                      aria-label={`${product.name} image placeholder`}
                    >
                      <span className="text-xs font-semibold text-[#77695d]">
                        PRODUCT / {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="size-10 text-[#302720]" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-xl font-semibold text-[#211c18]">
                        {product.name}
                      </h2>
                      {"secondaryId" in product ? (
                        <span id={product.secondaryId} className="scroll-mt-28" />
                      ) : null}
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
                            Suitable For
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">
                            {product.customers}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                            Customization Options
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
