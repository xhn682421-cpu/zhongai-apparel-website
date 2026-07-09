import Link from "next/link";
import { ArrowUpRight, Check, Images, MessageSquareText } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

const projectSupport = [
  "Product category, reference photo, or tech pack",
  "Target quantity, size range, and target market",
  "Fabric, color, logo, label, and packaging needs",
  "MOQ, sample, and bulk production review by project details",
];

export function ContactCTA() {
  return (
    <section className="bg-[#1f1916] py-20 text-[#f8f1e8] sm:py-24" aria-labelledby="contact-cta-title">
      <div className="site-container">
        <MotionReveal className="grid gap-10 lg:grid-cols-[1fr_0.78fr_0.72fr] lg:items-end lg:gap-10">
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
              Tell us the product category, reference photo or tech pack,
              target quantity, size range, logo / label / packaging needs, and
              target market for an initial OEM/ODM review.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#a99b8d]">
              Contact channels will be updated after official sales channels
              are confirmed. The inquiry form remains a preview form until
              email or CRM delivery is connected.
            </p>
          </div>
          <div
            className="relative min-h-72 overflow-hidden border border-white/15 bg-white/[0.04] p-5"
            role="img"
            aria-label="Sample review and packing photo placeholder"
          >
            <div className="absolute inset-4 border border-white/15" aria-hidden="true" />
            <div className="absolute inset-x-5 bottom-5 h-16 bg-[#3a3029]" aria-hidden="true" />
            <Images className="relative z-10 size-6 text-[#c7ae96]" aria-hidden="true" />
            <div className="relative z-10 mt-24">
              <p className="text-lg font-semibold text-[#fffaf3]">
                Sample review / packing photo
              </p>
              <p className="mt-2 text-sm leading-6 text-[#cfc3b5]">
                Add a real showroom, sample table, packing, or order review
                photo to support final inquiry conversion.
              </p>
            </div>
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
