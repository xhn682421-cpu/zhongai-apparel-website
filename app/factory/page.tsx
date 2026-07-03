import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "Yiwu Seamless Underwear Factory",
  description:
    "Explore Diyuan Apparel's Yiwu underwear factory with 70 digital circular seamless knitting machines, garment workshops, laboratory, and showrooms.",
  alternates: {
    canonical: "/factory",
    languages: { en: "/factory", "zh-CN": "/zh/factory" },
  },
};

const facilities = [
  {
    title: "70 Digital Circular Seamless Knitting Machines",
    description:
      "The knitting setup supports seamless underwear and sportswear development and bulk production across multiple product categories.",
  },
  {
    title: "Cutting & Sewing Workshop",
    description:
      "Cutting, sewing, assembly, and garment construction support styles that require finishing beyond the knitted body.",
  },
  {
    title: "Logo & Wash Label Application",
    description:
      "Heat transfer logo and wash label support helps prepare private label products to confirmed brand requirements.",
  },
  {
    title: "Finishing, Washing & Laboratory",
    description:
      "Finishing tables, washing equipment, and laboratory equipment support sample review and production preparation.",
  },
  {
    title: "Inspection & Needle Detection",
    description:
      "Quality checkpoints, final garment inspection, and needle detection support order review before packing and release.",
  },
  {
    title: "Underwear & Sportswear Showrooms",
    description:
      "Dedicated showroom areas help buyers review product directions, constructions, and development references.",
  },
];

export default function FactoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Yiwu Production Base"
        title="Factory capability for seamless underwear and sportswear"
        description="Diyuan Apparel combines digital seamless knitting with garment finishing, branding, inspection, and OEM/ODM coordination for overseas B2B orders."
        secondaryHref="/quality-control"
        secondaryLabel="View Quality Control"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <h2 className="text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Production facilities and support processes
            </h2>
            <p className="text-base leading-7 text-slate-600">
              Our factory workflow covers seamless knitting, garment processing,
              finishing, inspection, and packaging preparation. Dyeing and
              finishing support is coordinated through qualified production
              partners based on order requirements.
            </p>
          </div>

          <div className="mt-12 grid border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <article
                key={facility.title}
                className="border-b border-slate-300 py-7 sm:px-6 sm:nth-[2n+1]:border-r lg:border-r lg:nth-[3n+1]:pl-0 lg:nth-[3n]:border-r-0 lg:nth-[3n]:pr-0"
              >
                <p className="text-xs font-semibold text-slate-500">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950">
                  {facility.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {facility.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Knitting Workshop", "Cutting & Sewing", "Laboratory & Washing", "Showrooms"].map(
              (label) => (
                <div
                  key={label}
                  className="flex aspect-[4/3] items-end bg-slate-100 p-5 text-xs font-semibold text-slate-500"
                  role="img"
                  aria-label={`${label} image placeholder`}
                >
                  {label} image placeholder
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <PageCTA
        title="Review your production requirements with Diyuan Apparel"
        description="Tell us your product category, reference style, expected quantity, and required garment processes for an initial factory review."
      />
    </>
  );
}
