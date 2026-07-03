import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const qualityChecks = [
  {
    title: "Yarn inspection",
    description: "Yarn and material details are checked before knitting preparation begins.",
  },
  {
    title: "Raw white fabric inspection",
    description: "Raw white fabric is subject to 100% inspection before dyeing and finishing coordination.",
  },
  {
    title: "Dyed fabric inspection",
    description: "Dyed fabric is subject to 100% inspection before the next garment production stage.",
  },
  {
    title: "Final garment inspection",
    description: "Finished garments are subject to 100% inspection for workmanship and order details.",
  },
  {
    title: "AQL 2.5 outgoing QC",
    description: "Outgoing quality control is carried out based on AQL 2.5 before shipment release.",
  },
  {
    title: "Needle detection",
    description: "Needle detection supports final checking before packing and shipment preparation.",
  },
];

export function QualityControl() {
  return (
    <section className="bg-[#fbf7f0] py-20 sm:py-28" aria-labelledby="quality-control-title">
      <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <MotionReveal className="lg:sticky lg:top-8 lg:self-start">
          <div className="mb-7 flex size-12 items-center justify-center bg-[#2a221d] text-[#fffaf1]">
            <ShieldCheck className="size-6" aria-hidden="true" />
          </div>
          <SectionHeader
            eyebrow="Quality Control Highlight"
            title="Inspection built into the production flow"
            description="Quality checks cover yarn, fabric, finished garments, outgoing inspection, and needle detection at defined stages."
          />
          <Link
            href="/quality-control"
            className="mt-7 inline-flex items-center gap-2 border-b border-[#3a3029] pb-1 text-sm font-semibold text-[#3a3029]"
          >
            View quality control
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </MotionReveal>

        <div className="relative border-l border-[#bcae9e] pl-7 sm:pl-10">
          {qualityChecks.map((check, index) => (
            <MotionReveal key={check.title} delay={index * 0.04}>
              <article className="relative border-b border-[#ddd2c6] py-6 first:pt-0">
                <span className="absolute -left-[2.25rem] top-6 flex size-5 items-center justify-center bg-[#302720] text-[10px] font-semibold text-[#fffaf1] sm:-left-[3.1rem]">
                  {index + 1}
                </span>
                <div className="grid gap-2 sm:grid-cols-[0.72fr_1.28fr] sm:gap-8">
                  <h3 className="text-base font-semibold text-[#211c18]">
                    {check.title}
                  </h3>
                  <p className="text-sm leading-6 text-[#6e645b]">
                    {check.description}
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
