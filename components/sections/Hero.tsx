"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Cpu, Factory, Settings2, ShieldCheck, Shirt } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const factoryData = [
  {
    value: "70",
    label: "Digital Seamless Knitting Machines",
    icon: Cpu,
  },
  {
    value: "AQL 2.5",
    label: "Outgoing Quality Control",
    icon: ShieldCheck,
  },
  {
    value: "2 Focuses",
    label: "Panties & Sportswear Production",
    icon: Shirt,
  },
  {
    value: "OEM/ODM",
    label: "Customization Support",
    icon: Settings2,
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#f5efe5] text-[#201b17]">
      <div className="site-container grid gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:py-18">
        <MotionReveal className="relative z-10">
          <div className="inline-flex items-center gap-2 border border-[#c9baaa] bg-[#fffaf1] px-3 py-2 text-xs font-semibold uppercase text-[#66584c]">
            <Factory className="size-4" aria-hidden="true" />
            Yiwu-based seamless apparel factory
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] text-[#1c1815] sm:text-5xl lg:text-[3.5rem]">
            Seamless manufacturing built for private label growth
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#665d55]">
            Diyuan Apparel develops and manufactures seamless underwear,
            activewear, sports bras, and yoga wear with OEM/ODM support from
            sample review through bulk production.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf1] transition-colors hover:bg-[#3b3029]"
            >
              Send Inquiry
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center justify-center border border-[#a99887] bg-transparent px-6 text-sm font-semibold text-[#2a231e] transition-colors hover:bg-[#e8ddcf]"
            >
              View Products
            </Link>
          </div>
          <p className="mt-6 text-sm leading-6 text-[#7b7066]">
            MOQ, sample timing, and bulk lead time are reviewed according to the
            product and customization requirements.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08} className="relative min-h-115 lg:min-h-130">
          <div className="absolute left-0 top-0 h-[66%] w-[72%] border border-[#bcae9f] bg-[#d9cdbd] p-5 shadow-[0_20px_45px_rgba(52,42,34,0.12)]">
            <div className="flex h-full flex-col justify-between border border-[#b4a493] p-5">
              <Factory className="size-6 text-[#4f4238]" aria-hidden="true" />
              <div>
                <p className="text-lg font-semibold">Factory workshop photo</p>
                <p className="mt-2 text-sm text-[#716357]">
                  Exterior or full workshop view
                </p>
              </div>
            </div>
          </div>

          <motion.div
            className="absolute right-0 top-[8%] h-[48%] w-[42%] bg-[#27201b] p-5 text-[#f8f1e8] shadow-[0_18px_40px_rgba(31,24,19,0.2)]"
            whileHover={reduceMotion ? undefined : { scale: 1.015 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-full flex-col justify-between border border-white/15 p-4">
              <Cpu className="size-5 text-[#c8b49f]" aria-hidden="true" />
              <div>
                <p className="font-semibold">Seamless knitting machines</p>
                <p className="mt-2 text-xs leading-5 text-[#cfc1b4]">
                  Real digital circular machine photo
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-0 right-[5%] h-[42%] w-[56%] border border-[#b7a795] bg-[#eee4d7] p-5 shadow-[0_18px_40px_rgba(52,42,34,0.12)]"
            whileHover={reduceMotion ? undefined : { scale: 1.012 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-full flex-col justify-between border border-[#c7b8a8] p-4">
              <Shirt className="size-5 text-[#594b40]" aria-hidden="true" />
              <div>
                <p className="font-semibold">Showroom samples</p>
                <p className="mt-2 text-xs leading-5 text-[#74675b]">
                  Underwear and sportswear display photo
                </p>
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-[8%] left-[5%] hidden border-l-2 border-[#2c241f] pl-4 text-xs font-semibold uppercase text-[#675a4e] sm:block">
            Real factory visuals
            <br />
            to be supplied
          </div>
        </MotionReveal>
      </div>

      <div className="bg-[#211b17] text-[#f8f1e8]">
        <div className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
          {factoryData.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.label}
                delay={index * 0.06}
                distance={12}
                className="border-b border-white/10 py-6 sm:px-6 sm:nth-[2n+1]:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <div className="flex items-start gap-4">
                  <Icon className="mt-1 size-5 shrink-0 text-[#bca58f]" aria-hidden="true" />
                  <div>
                    <p className="text-xl font-semibold">{item.value}</p>
                    <p className="mt-1 text-xs leading-5 text-[#c8bbb0]">
                      {item.label}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
