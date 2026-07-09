import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  FileText,
  Images,
  Layers3,
  PackageCheck,
  Palette,
  Ruler,
  Shirt,
  Tags,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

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
  {
    title: "Fabric Customization",
    description:
      "Review composition, handfeel, stretch, knit structure, and product application.",
    icon: Layers3,
  },
  {
    title: "Color Customization",
    description:
      "Confirm color direction and order requirements before material and production planning.",
    icon: Palette,
  },
  {
    title: "Size Development",
    description:
      "Support size range, measurement review, and grading based on the target market.",
    icon: Ruler,
  },
  {
    title: "Logo / Wash Label",
    description:
      "Support heat transfer logos, wash labels, and confirmed brand details.",
    icon: Tags,
  },
  {
    title: "Packaging",
    description:
      "Coordinate polybags, hangtags, size marks, and private label packing needs.",
    icon: PackageCheck,
  },
  {
    title: "Sample Development",
    description:
      "Develop samples from references, specifications, drawings, or product concepts.",
    icon: Shirt,
  },
  {
    title: "Bulk Production",
    description:
      "Move approved specifications into material preparation, knitting, garment processes, and packing.",
    icon: Boxes,
  },
];

const workflow = [
  "Inquiry & Requirement Review",
  "Reference Style / Tech Pack",
  "Fabric, Color & Size Confirmation",
  "Sample Development & Approval",
  "Bulk Production",
  "Quality Inspection",
  "Packaging & Shipment",
];

const buyerInputs = [
  "Reference photo or garment sample",
  "Tech pack or measurement direction",
  "Target quantity and size range",
  "Logo file and label requirements",
  "Packaging request",
  "Target market and product positioning",
];

const photoModules = [
  {
    title: "Fabric / yarn / swatch review",
    note: "Add real yarn, swatch, and fabric handfeel review photos.",
  },
  {
    title: "Color card / lab dip review",
    note: "Add color card, lab dip, or color confirmation photography.",
  },
  {
    title: "Size fitting / sample measurement",
    note: "Add measurement table, size check, or fitting review photos.",
  },
  {
    title: "Heat transfer logo / wash label",
    note: "Add logo placement, heat transfer, and wash label detail photos.",
  },
  {
    title: "Packaging / hangtag / polybag",
    note: "Add private label packing, hangtag, polybag, and carton review photos.",
  },
  {
    title: "Sample development table",
    note: "Add sample room, development table, or pre-production review photos.",
  },
];

export default function OemOdmPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#f5efe5] py-16 text-[#211c18] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Private Label Manufacturing
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              OEM/ODM support from product idea to bulk shipment
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#6f655c]">
              We support overseas brands with product review, sample
              development, flexible customization, bulk production, quality
              inspection, and packaging coordination.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-[#3b3029]"
            >
              Get OEM/ODM Support
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Customization Scope
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              Practical modules for private label seamless apparel
            </h2>
          </MotionReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <MotionReveal key={service.title} delay={index * 0.04}>
                  <article className="group min-h-58 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(54,43,34,0.09)]">
                    <div className="flex items-center justify-between">
                      <Icon className="size-5 text-[#302720]" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#9a8a79]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-semibold text-[#211c18]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#6c6259]">
                      {service.description}
                    </p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f2eade] py-16 sm:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Buyer Preparation
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              What buyers should send for review
            </h2>
            <p className="mt-5 text-base leading-7 text-[#6f655c]">
              MOQ, sample timing, and bulk lead time are reviewed after product
              details, material direction, customization needs, and order
              requirements are confirmed.
            </p>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {buyerInputs.map((item, index) => (
              <MotionReveal key={item} delay={index * 0.04}>
                <div className="flex gap-4 border border-[#d8ccbe] bg-[#fffaf3] p-5">
                  <FileText className="mt-0.5 size-5 shrink-0 text-[#302720]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                      Input {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-[#211c18]">
                      {item}
                    </h3>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211b17] py-16 text-[#f7f1e7] sm:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">
              Project Workflow
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              From inquiry to shipment
            </h2>
            <p className="mt-5 text-base leading-7 text-[#cfc3b5]">
              Each project is reviewed according to product complexity,
              material availability, quantity, customization, and production
              schedule.
            </p>
          </MotionReveal>

          <ol className="space-y-4">
            {workflow.map((step, index) => (
              <MotionReveal key={step} delay={index * 0.04}>
                <li className="grid gap-4 border border-white/10 bg-white/[0.04] p-5 sm:grid-cols-[4rem_1fr]">
                  <span className="text-xs font-semibold text-[#b9aa9a]">
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#c8b49f]" aria-hidden="true" />
                    <span className="font-semibold text-[#fffaf3]">{step}</span>
                  </div>
                </li>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Photo-ready OEM/ODM Modules
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              Add real customization photos when available
            </h2>
          </MotionReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photoModules.map((module, index) => (
              <MotionReveal key={module.title} delay={index * 0.04}>
                <article
                  className="relative min-h-72 overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)]"
                  role="img"
                  aria-label={`${module.title} photo placeholder`}
                >
                  <div className="absolute inset-4 border border-[#c4b5a5]" aria-hidden="true" />
                  <div className="absolute inset-x-5 bottom-5 h-16 bg-[#e3d7c9]" aria-hidden="true" />
                  <Images className="relative z-10 size-5 text-[#302720]" aria-hidden="true" />
                  <div className="relative z-10 mt-24">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                      OEM Photo {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold text-[#211c18]">
                      {module.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#6c6259]">
                      {module.note}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
