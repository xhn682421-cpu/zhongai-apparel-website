"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cog, Factory, Images, ScanLine } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const previewItems = [
  {
    title: "Factory exterior",
    note: "Use a real exterior or entrance photo to establish the Yiwu factory presence.",
    icon: Factory,
    className: "min-h-96 lg:col-span-7 lg:row-span-2",
    tone: "bg-[#d5c8b7] text-[#211c18]",
    label: "Main factory visual",
  },
  {
    title: "Seamless knitting workshop",
    note: "Replace with digital circular seamless knitting machine photos.",
    icon: Cog,
    className: "min-h-60 lg:col-span-5",
    tone: "bg-[#f0e7da] text-[#211c18]",
    label: "70-machine capability",
  },
  {
    title: "Underwear showroom",
    note: "Use real underwear showroom or sample display photography.",
    icon: Images,
    className: "min-h-60 lg:col-span-3",
    tone: "bg-[#302720] text-[#f7f1e7]",
    label: "Panties sample display",
  },
  {
    title: "Sportswear showroom",
    note: "Use sports bra, yoga wear, activewear, and seamless knit top samples.",
    icon: ScanLine,
    className: "min-h-60 lg:col-span-2",
    tone: "bg-[#b9a58f] text-[#211c18]",
    label: "Activewear samples",
  },
];

export function FactoryPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#211b17] py-20 text-[#f7f1e7] sm:py-28">
      <div className="site-container">
        <MotionReveal>
          <SectionHeader
            eyebrow="Inside Zhongai Apparel"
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
                  className={`group relative flex h-full min-h-[inherit] flex-col justify-between overflow-hidden border border-white/10 p-6 ${item.tone}`}
                  whileHover={reduceMotion ? undefined : { scale: 1.012 }}
                  transition={{ duration: 0.25 }}
                  role="img"
                  aria-label={`${item.title} photo placeholder`}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_45%,rgba(0,0,0,0.08))] opacity-80" />
                  <div className="absolute right-6 top-16 h-px w-24 bg-current opacity-20 transition-transform duration-300 group-hover:scale-x-125" />
                  <div className="relative z-10 flex items-center justify-between">
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="border border-current/20 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] opacity-70">
                      {item.label}
                    </span>
                  </div>
                  <div className="relative z-10 mt-20">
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
