import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "OEM/ODM Seamless Underwear Manufacturing",
  description:
    "OEM/ODM seamless underwear and activewear manufacturing with fabric, color, size, logo, label, packaging, sample, and bulk production support.",
  alternates: {
    canonical: "/oem-odm",
    languages: { en: "/oem-odm", "zh-CN": "/zh/oem-odm" },
  },
};

const services = [
  ["Fabric & Yarn", "Review fabric composition, yarn direction, hand feel, stretch, and product application."],
  ["Color & Size", "Confirm color direction, size range, measurements, and grading requirements for the target market."],
  ["Logo & Labels", "Support heat transfer logos, wash labels, brand labels, and other confirmed branding details."],
  ["Packaging", "Coordinate polybags, hangtags, size marks, and private label packaging requirements."],
  ["Sample Development", "Develop and review samples from references, specifications, drawings, or product concepts."],
  ["Bulk Production", "Coordinate approved specifications through material preparation, knitting, garment processes, and packing."],
];

const workflow = [
  "Inquiry & Requirement Review",
  "Reference Style / Tech Pack",
  "Material & Customization Confirmation",
  "Sample Development & Approval",
  "Bulk Production",
  "Quality Inspection",
  "Packaging & Shipment",
];

export default function OemOdmPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Label Manufacturing"
        title="OEM/ODM support from product idea to bulk shipment"
        description="We support overseas brands with product review, sample development, flexible customization, bulk production, quality inspection, and packaging coordination."
        secondaryHref="/products"
        secondaryLabel="View Products"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase text-slate-600">
              Customization Scope
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
              Flexible support for private label programs
            </h2>
          </div>
          <div className="mt-10 grid border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([title, description]) => (
              <article
                key={title}
                className="border-b border-slate-300 py-7 sm:px-6 sm:nth-[2n+1]:border-r lg:border-r lg:nth-[3n+1]:pl-0 lg:nth-[3n]:border-r-0 lg:nth-[3n]:pr-0"
              >
                <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-600">
              Project Workflow
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
              From inquiry to shipment
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Each project is reviewed according to product complexity, material
              availability, quantity, customization, and production schedule.
            </p>
          </div>
          <ol className="border-t border-slate-300">
            {workflow.map((step, index) => (
              <li
                key={step}
                className="grid gap-2 border-b border-slate-300 py-5 sm:grid-cols-[5rem_1fr]"
              >
                <span className="text-xs font-semibold text-slate-500">
                  STEP {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-semibold text-slate-950">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PageCTA
        title="Start an OEM/ODM development discussion"
        description="Send your product references, target market, quantity, and customization needs so our team can review the next development steps."
      />
    </>
  );
}
