"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cog, Factory, Images, ScanLine } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const previewItems = [
  {
    title: "Factory overall view",
    note: "Exterior or full production-floor photo",
    icon: Factory,
    className: "min-h-80 lg:col-span-7 lg:row-span-2",
    tone: "bg-[#d5c8b7] text-[#211c18]",
  },
  {
    title: "Seamless knitting machines",
    note: "Real photo of the digital circular knitting workshop",
    icon: Cog,
    className: "min-h-56 lg:col-span-5",
    tone: "bg-[#f0e7da] text-[#211c18]",
  },
  {
    title: "Workshop process",
    note: "Cutting, sewing, finishing, or inspection photo",
    icon: ScanLine,
    className: "min-h-56 lg:col-span-3",
    tone: "bg-[#302720] text-[#f7f1e7]",
  },
  {
    title: "Showroom samples",
    note: "Underwear and sportswear showroom photo",
    icon: Images,
    className: "min-h-56 lg:col-span-2",
    tone: "bg-[#b9a58f] text-[#211c18]",
  },
];

export function FactoryPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#211b17] py-20 text-[#f7f1e7] sm:py-28">
      <div className="site-container">
        <MotionReveal>
          <SectionHeader
            eyebrow="Inside Diyuan Apparel"
            title="A real factory story, ready for real photography"
            description="The production setup combines seamless knitting with garment processing, finishing, inspection, laboratory support, and dedicated underwear and sportswear showrooms."
            inverted
          />
        </MotionReveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {previewItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.title}
                className={item.className}
                delay={index * 0.06}
              >
                <motion.div
                  className={`group flex h-full min-h-[inherit] flex-col justify-between overflow-hidden border border-white/10 p-6 ${item.tone}`}
                  whileHover={reduceMotion ? undefined : { scale: 1.012 }}
                  transition={{ duration: 0.25 }}
                  role="img"
                  aria-label={`${item.title} photo placeholder`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="text-xs font-semibold opacity-60">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-20">
                    <p className="text-xl font-semibold">{item.title}</p>
                    <p className="mt-2 max-w-sm text-sm leading-6 opacity-70">
                      {item.note}
                    </p>
                  </div>
                </motion.div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
