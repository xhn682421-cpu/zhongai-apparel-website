import Link from "next/link";
import { Boxes, Clock3, MessageSquareText } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const guidance = [
  {
    icon: Boxes,
    title: "MOQ review",
    text: "MOQ depends on product type, fabric, color quantity, size range, and customization requirements.",
  },
  {
    icon: Clock3,
    title: "Sample & lead time",
    text: "Sample development and bulk lead time can be reviewed after product details are confirmed.",
  },
  {
    icon: MessageSquareText,
    title: "What to send",
    text: "Share a reference style, target market, expected quantity, and branding needs for an initial review.",
  },
];

export function SampleLeadTime() {
  return (
    <section className="border-y border-[#d8cdbf] bg-[#e8ddcf] py-16 sm:py-20">
      <div className="site-container">
        <MotionReveal className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase text-[#786b5e]">
              Before You Inquire
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              Clear next steps without fixed assumptions
            </h2>
            <Link
              href="/contact"
              className="mt-7 inline-flex min-h-12 items-center justify-center bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf1] transition-colors hover:bg-[#3a3029]"
            >
              Send Product Details
            </Link>
          </div>
          <div className="grid border-t border-[#bdae9d] sm:grid-cols-3">
            {guidance.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-b border-[#bdae9d] py-6 sm:border-b-0 sm:border-r sm:px-5 sm:last:border-r-0 sm:last:pr-0"
                >
                  <Icon className="size-5 text-[#493c32]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold text-[#211c18]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#6c6055]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
