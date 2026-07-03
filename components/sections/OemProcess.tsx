"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Beaker, PackageCheck, Palette, Ruler, SwatchBook, Tags } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const customizationOptions = [
  {
    title: "Fabric customization",
    description: "Review yarn, composition, hand feel, stretch, and product application.",
    icon: SwatchBook,
  },
  {
    title: "Color customization",
    description: "Confirm color direction according to product and order requirements.",
    icon: Palette,
  },
  {
    title: "Size development",
    description: "Develop and review size ranges and key measurements for the target market.",
    icon: Ruler,
  },
  {
    title: "Logo & wash labels",
    description: "Support heat transfer logos, wash labels, and confirmed branding details.",
    icon: Tags,
  },
  {
    title: "Packaging customization",
    description: "Coordinate polybags, hangtags, size marks, and private label packaging.",
    icon: PackageCheck,
  },
  {
    title: "Sample development",
    description: "Develop samples from references, specifications, drawings, or product concepts.",
    icon: Beaker,
  },
];

const process = ["Inquiry", "Reference", "Sample", "Confirmation", "Bulk production", "Shipment"];

export function OemProcess() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#ede4d8] py-20 sm:py-28" aria-labelledby="oem-process-title">
      <div className="site-container">
        <MotionReveal className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
          <SectionHeader
            eyebrow="OEM/ODM Customization"
            title="A practical development path for private label projects"
            description="Customization is reviewed around the product, target market, material direction, branding, and order requirements before sample and bulk production."
          />
          <p className="border-l-2 border-[#55483d] pl-5 text-sm leading-7 text-[#6d6156]">
            Send a reference garment, tech pack, image, or initial concept. Our
            team can review the construction and confirm the next development
            steps with you.
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-px overflow-hidden border border-[#cfc1b2] bg-[#cfc1b2] sm:grid-cols-2 lg:grid-cols-3">
          {customizationOptions.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionReveal key={item.title} delay={index * 0.05}>
                <motion.article
                  className="group h-full bg-[#f8f2e9] p-6"
                  whileHover={reduceMotion ? undefined : { backgroundColor: "#fffaf2" }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="size-5 text-[#493c32]" strokeWidth={1.7} aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#9a8a79]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-[#211c18]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#6e6359]">
                    {item.description}
                  </p>
                </motion.article>
              </MotionReveal>
            );
          })}
        </div>

        <MotionReveal className="mt-10 border-y border-[#bfae9d] py-6">
          <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {process.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-sm font-semibold text-[#3b312a]">
                <span className="flex size-7 shrink-0 items-center justify-center bg-[#2a221d] text-xs text-[#fffaf1]">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </MotionReveal>
      </div>
    </section>
  );
}
