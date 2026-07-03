import Link from "next/link";
import { ArrowUpRight, Check, MessageSquareText } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const projectSupport = [
  "OEM/ODM development support",
  "Fabric, color, logo, label, and packaging customization",
  "Private label and wholesale order review",
];

export function ContactCTA() {
  return (
    <section className="bg-[#1f1916] py-20 text-[#f8f1e8] sm:py-24" aria-labelledby="contact-cta-title">
      <div className="site-container">
        <MotionReveal className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
          <div>
            <div className="flex size-11 items-center justify-center border border-white/15 text-[#c7ae96]">
              <MessageSquareText className="size-5" aria-hidden="true" />
            </div>
            <p className="mt-7 text-xs font-semibold uppercase text-[#b9aa9a]">
              Start a Project
            </p>
            <h2 id="contact-cta-title" className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
              Bring your next seamless apparel project to the factory floor
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#cfc3b5]">
              Tell us your product idea, target market, fabric preference,
              quantity, and customization needs for an initial OEM/ODM review.
            </p>
          </div>
          <div>
            <ul className="border-t border-white/15">
              {projectSupport.map((item) => (
                <li key={item} className="flex gap-3 border-b border-white/15 py-4 text-sm text-[#ded3c7]">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#c7ae96]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#f5ecdf] px-6 text-sm font-semibold text-[#211b17] transition-colors hover:bg-white">
                Send Inquiry
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/products" className="inline-flex min-h-12 items-center justify-center border border-white/20 px-6 text-sm font-semibold text-[#f8f1e8] transition-colors hover:bg-white/5">
                View Products
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
