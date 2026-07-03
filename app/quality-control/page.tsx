import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "AQL 2.5 Apparel Quality Control",
  description:
    "See Diyuan Apparel's quality process for yarn, fabric, finished garments, 100% inspections, AQL 2.5 outgoing control, and needle detection.",
  alternates: {
    canonical: "/quality-control",
    languages: { en: "/quality-control", "zh-CN": "/zh/quality-control" },
  },
};

const checks = [
  ["Yarn Inspection", "Review yarn and material information before knitting preparation and production setup."],
  ["Material Checking", "Confirm relevant material details against the approved sample and order requirements."],
  ["Raw White Fabric Inspection 100%", "Inspect 100% of raw white fabric before dyeing and finishing coordination."],
  ["Dyed Fabric Inspection 100%", "Inspect 100% of dyed fabric before cutting, sewing, and garment finishing stages."],
  ["Final Garment Inspection 100%", "Inspect 100% of finished garments for workmanship and confirmed order details."],
  ["OQC Based on AQL 2.5", "Carry out outgoing quality control based on AQL 2.5 before order release."],
  ["Needle Detection", "Use needle detection as part of final checking before packing and shipment preparation."],
];

export default function QualityControlPage() {
  return (
    <>
      <PageHero
        eyebrow="Inspection Process"
        title="Quality control from yarn preparation to outgoing inspection"
        description="Diyuan Apparel uses defined checking stages across materials, fabric, garment production, packing preparation, and final order release."
        secondaryHref="/factory"
        secondaryLabel="View Factory"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="site-container grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-600">
              Inspection Stages
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Documented checks at key production points
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Inspection requirements are reviewed against the approved sample,
              specifications, and order details. Specific testing needs should be
              confirmed before production.
            </p>
          </div>
          <ol className="border-t border-slate-300">
            {checks.map(([title, description], index) => (
              <li
                key={title}
                className="grid gap-3 border-b border-slate-300 py-6 sm:grid-cols-[4rem_1fr] sm:gap-6"
              >
                <span className="text-xs font-semibold text-slate-500">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-900 py-12 text-white">
        <div className="site-container grid gap-px bg-slate-700 sm:grid-cols-3">
          {[
            ["100%", "Raw white fabric inspection"],
            ["100%", "Dyed fabric and final garment inspection"],
            ["AQL 2.5", "Outgoing quality control basis"],
          ].map(([value, label]) => (
            <div key={label} className="bg-slate-900 p-6">
              <p className="text-3xl font-bold">{value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <PageCTA
        title="Share your product and inspection requirements"
        description="Tell us the target market, product specifications, packing standard, and any buyer-specific inspection requirements for review."
      />
    </>
  );
}
