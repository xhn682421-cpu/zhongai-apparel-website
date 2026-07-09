import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  Spool,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "AQL 2.5 Apparel Quality Control",
  description:
    "See Zhongai Apparel's quality process for seamless underwear and sportswear OEM/ODM production, including AQL 2.5 outgoing control.",
  alternates: {
    canonical: "/quality-control",
    languages: { en: "/quality-control", "zh-CN": "/zh/quality-control" },
  },
};

const checks = [
  {
    title: "Yarn Inspection",
    description:
      "Review yarn and material information before knitting preparation and production setup.",
    icon: Spool,
  },
  {
    title: "Material Checking",
    description:
      "Confirm relevant material details against the approved sample and order requirements.",
    icon: ClipboardCheck,
  },
  {
    title: "Raw White Fabric Inspection 100%",
    description:
      "Inspect 100% of raw white fabric before dyeing and finishing coordination.",
    icon: CheckCircle2,
  },
  {
    title: "Dyed Fabric Inspection 100%",
    description:
      "Inspect 100% of dyed fabric before cutting, sewing, and garment finishing stages.",
    icon: CheckCircle2,
  },
  {
    title: "Final Garment Inspection 100%",
    description:
      "Inspect 100% of finished garments for workmanship and confirmed order details.",
    icon: ShieldCheck,
  },
  {
    title: "OQC Based on AQL 2.5",
    description:
      "Carry out outgoing quality control based on AQL 2.5 before order release.",
    icon: PackageCheck,
  },
  {
    title: "Needle Detection",
    description:
      "Use needle detection as part of final checking before packing and shipment preparation.",
    icon: ScanLine,
  },
];

export default function QualityControlPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#211b17] py-16 text-[#f7f1e7] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">
              Inspection Process
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              Quality control from yarn preparation to outgoing inspection
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#cfc3b5]">
              Zhongai Apparel is a Yiwu-based seamless underwear and sportswear
              OEM/ODM manufacturer with defined checking stages across
              materials, fabric, garment production, packing preparation, and
              final order release.
            </p>
            <Link
              href="/factory"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#b9aa9a] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-white/10"
            >
              View Factory
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Documented Checkpoints
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              Inspection stages built into the production flow
            </h2>
            <p className="mt-5 text-base leading-7 text-[#6f655c]">
              Inspection requirements are reviewed against the approved sample,
              specifications, and order details. Specific testing needs should be
              confirmed before production.
            </p>
          </MotionReveal>

          <ol className="relative space-y-4 before:absolute before:left-6 before:top-0 before:hidden before:h-full before:w-px before:bg-[#d8ccbe] sm:before:block">
            {checks.map((check, index) => {
              const Icon = check.icon;
              return (
                <MotionReveal key={check.title} delay={index * 0.04}>
                  <li className="relative grid gap-4 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] sm:grid-cols-[4rem_1fr]">
                    <div className="relative z-10 flex size-12 items-center justify-center bg-[#211b17] text-[#fffaf3]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                        Step {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-[#211c18]">
                        {check.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#6c6259]">
                        {check.description}
                      </p>
                    </div>
                  </li>
                </MotionReveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-[#211b17] py-12 text-[#f7f1e7]">
        <div className="site-container grid gap-px bg-white/10 sm:grid-cols-3">
          {[
            ["100%", "Raw white fabric inspection"],
            ["100%", "Dyed fabric and final garment inspection"],
            ["AQL 2.5", "Outgoing quality control basis"],
          ].map(([value, label], index) => (
            <MotionReveal key={label} delay={index * 0.06}>
              <div className="bg-[#211b17] p-6">
                <p className="text-3xl font-bold text-[#fffaf3]">{value}</p>
                <p className="mt-2 text-sm leading-6 text-[#cfc3b5]">{label}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>
    </>
  );
}
