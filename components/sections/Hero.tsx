"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Factory,
  Images,
  Settings2,
  ShieldCheck,
  Shirt,
} from "lucide-react";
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
      <div className="site-container grid gap-9 py-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:gap-12 lg:py-14">
        <MotionReveal className="relative z-10">
          <div className="inline-flex items-center gap-2 border border-[#c9baaa] bg-[#fffaf1] px-3 py-2 text-xs font-semibold uppercase text-[#66584c]">
            <Factory className="size-4" aria-hidden="true" />
            Zhongai Apparel · Yiwu seamless OEM/ODM factory
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.06] text-[#1c1815] sm:text-5xl lg:text-[3.45rem]">
            Seamless underwear and sportswear manufacturing for private label brands
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#665d55] sm:text-lg sm:leading-8">
            Zhongai Apparel is a Yiwu-based seamless underwear and sportswear
            OEM/ODM manufacturer. We support private label seamless underwear,
            activewear, sports bras, and yoga wear with 70 digital circular
            seamless knitting machines and AQL 2.5 outgoing quality control.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "70 digital circular seamless knitting machines",
              "AQL 2.5 outgoing QC",
              "Yiwu factory",
              "OEM/ODM support",
              "Underwear · yoga wear · sports bras · activewear",
            ].map((item) => (
              <span
                key={item}
                className="border border-[#d4c7b9] bg-[#fffaf3] px-3 py-1.5 text-xs font-semibold text-[#5f5349]"
              >
                {item}
              </span>
            ))}
          </div>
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
          <p className="mt-5 max-w-xl border-l-2 border-[#2c241f] pl-4 text-sm font-medium leading-6 text-[#675a4e]">
            Send us your reference style, target quantity, fabric direction, and
            branding needs. MOQ, sample timing, and bulk lead time are reviewed
            by product and customization requirements.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08} className="relative min-h-[520px] sm:min-h-[520px] lg:min-h-[560px]">
          <div className="absolute left-0 top-0 h-[66%] w-full border border-[#bcae9f] bg-[#d8cbbb] p-4 shadow-[0_24px_55px_rgba(52,42,34,0.14)] sm:w-[77%]">
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-[#aa9a89] bg-[linear-gradient(135deg,rgba(255,250,243,0.32),rgba(52,42,34,0.12))] p-5">
              <div className="absolute inset-x-0 top-0 h-12 bg-[linear-gradient(90deg,rgba(33,27,23,0.12),transparent)]" aria-hidden="true" />
              <div className="absolute bottom-5 right-5 grid grid-cols-4 gap-1 opacity-35" aria-hidden="true">
                {Array.from({ length: 16 }).map((_, index) => (
                  <span key={index} className="size-2 border border-[#6f6256]" />
                ))}
              </div>
              <div className="flex items-start justify-between gap-4">
                <Factory className="size-7 text-[#4f4238]" aria-hidden="true" />
                <span className="max-w-[9.5rem] border border-[#b4a493] bg-[#f5efe5]/80 px-3 py-2 text-right text-[11px] font-semibold uppercase leading-4 text-[#625548]">
                  Real factory visual to be supplied
                </span>
              </div>
              <div>
                <p className="text-2xl font-semibold">Factory workshop photo</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-[#716357]">
                  Main production-floor image for factory exterior, workshop
                  entrance, or seamless production area.
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#76695c]">
              <span className="h-px w-8 bg-[#a99887]" aria-hidden="true" />
              Factory exterior / entrance / workshop
            </div>
          </div>

          <motion.div
            className="absolute bottom-[18%] right-0 h-[34%] w-[58%] border border-[#4a3c32] bg-[#27201b] p-4 text-[#f8f1e8] shadow-[0_18px_40px_rgba(31,24,19,0.22)] sm:top-[12%] sm:h-[36%] sm:w-[42%]"
            whileHover={reduceMotion ? undefined : { scale: 1.015 }}
            transition={{ duration: 0.25 }}
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-white/15 p-4">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_48%,rgba(255,255,255,0.04))]" aria-hidden="true" />
              <Cpu className="size-5 text-[#c8b49f]" aria-hidden="true" />
              <div>
                <p className="font-semibold">Seamless knitting machines</p>
                <p className="mt-2 text-xs leading-5 text-[#cfc1b4]">
                  70 digital circular seamless knitting machines
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-[6%] h-[30%] w-[62%] border border-[#b7a795] bg-[#eee4d7] p-4 shadow-[0_18px_40px_rgba(52,42,34,0.12)] sm:left-auto sm:right-[7%] sm:h-[34%] sm:w-[54%]"
            whileHover={reduceMotion ? undefined : { scale: 1.012 }}
            transition={{ duration: 0.25 }}
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-[#c7b8a8] p-4">
              <div className="absolute left-0 top-0 h-full w-10 bg-[#d7cabd]/70" aria-hidden="true" />
              <Images className="size-5 text-[#594b40]" aria-hidden="true" />
              <div>
                <p className="font-semibold">Showroom samples</p>
                <p className="mt-2 text-xs leading-5 text-[#74675b]">
                  Underwear, sports bra, yoga wear, and activewear samples
                </p>
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-[6%] left-0 hidden max-w-[12rem] border-l-2 border-[#2c241f] pl-4 text-xs font-semibold uppercase leading-5 text-[#675a4e] sm:block">
            Sampling, production, inspection, and private label review in one
            factory workflow.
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
