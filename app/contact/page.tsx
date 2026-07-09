import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Building2, Mail, MapPin, MessageSquareText } from "lucide-react";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { activeSocialLinks } from "@/data/socialLinks";

export const metadata: Metadata = {
  title: "Contact Seamless Apparel Manufacturer",
  description:
    "Contact Zhongai Apparel in Yiwu, China for seamless underwear, activewear, sportswear, private label, and OEM/ODM manufacturing inquiries.",
  alternates: {
    canonical: "/contact",
    languages: { en: "/contact", "zh-CN": "/zh/contact" },
  },
};

const companyDetails: Array<{
  label: string;
  value: string;
  icon: LucideIcon;
}> = [
  { label: "Company Name", value: "Zhongai Apparel", icon: Building2 },
  {
    label: "Legal Company",
    value: "Yiwu Zhongai Apparel Co., Ltd.",
    icon: Building2,
  },
  { label: "Location", value: "Yiwu, Zhejiang, China", icon: MapPin },
];

const inquiryChecklist = [
  "Product category and reference photo or tech pack",
  "Target quantity, size range, and target market",
  "Fabric direction, color plan, logo, label, and packaging needs",
  "Sample development, MOQ review, and expected bulk order timing",
];

export default function ContactPage() {
  return (
    <section className="bg-[#f5efe5] py-16 text-[#211c18] sm:py-20">
      <div className="site-container grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
        <div>
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              Contact Zhongai Apparel
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] sm:text-5xl">
              Send your seamless apparel inquiry
            </h1>
            <p className="mt-6 text-base leading-7 text-[#6f655c]">
              Tell us about your product category, reference style, target
              market, quantity, size range, fabric direction, and customization
              requirements. Our team can review your project for OEM/ODM
              development and production support.
            </p>
          </MotionReveal>

          <div className="mt-10 grid gap-4">
            {companyDetails.map(({ label, value, icon: Icon }, index) => (
              <MotionReveal key={label} delay={index * 0.05}>
                <div className="border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)]">
                  <div className="flex items-start gap-4">
                    <Icon className="mt-1 size-5 shrink-0 text-[#302720]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                        {label}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[#211c18]">
                        {value}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={0.12} className="mt-10 border border-[#d8ccbe] bg-[#e8ddcf] p-6">
            <h2 className="text-xl font-bold text-[#211c18]">
              What to include in your inquiry
            </h2>
            <ul className="mt-4 space-y-3">
              {inquiryChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[#6c6259]">
                  <span className="mt-2 size-1.5 shrink-0 bg-[#2c241f]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </MotionReveal>

          <MotionReveal delay={0.16} className="mt-10 bg-[#211b17] p-6 text-[#f7f1e7]">
            <div className="flex items-center gap-3">
              <MessageSquareText className="size-5 text-[#c8b49f]" aria-hidden="true" />
              <h2 className="text-xl font-bold">Direct Contact</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#cfc3b5]">
              Contact details will be updated after official sales channels are
              confirmed.
            </p>
            {activeSocialLinks.length > 0 ? (
              <ul className="mt-5 divide-y divide-white/10">
                {activeSocialLinks.map((item) => (
                  <li key={item.id} className="py-4">
                    <a
                      href={item.href}
                      className="group flex items-center justify-between gap-4 text-sm font-semibold text-[#fffaf3]"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      <span>
                        <span className="block text-[11px] uppercase tracking-[0.12em] text-[#b9aa9a]">
                          {item.label}
                        </span>
                        <span className="mt-1 block break-all">{item.displayValue}</span>
                      </span>
                      {item.id === "email" ? (
                        <Mail className="size-4 shrink-0 text-[#c8b49f]" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="size-4 shrink-0 text-[#c8b49f] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </MotionReveal>
        </div>

        <MotionReveal delay={0.08}>
          <div className="border border-[#d8ccbe] bg-[#fffaf3] p-6 shadow-[0_18px_45px_rgba(54,43,34,0.08)] sm:p-8">
            <div className="border-b border-[#ddd2c6] pb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
                Project Details
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#211c18]">
                Share your product requirements
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#6f655c]">
                Share as much detail as possible for a more useful initial
                project review. Product references, target quantity, size range,
                logo / label / packaging needs, and target market help us review
                sample, MOQ, and bulk production direction. This preview form
                will need email or CRM delivery connected before launch. Fields
                marked with * are required.
              </p>
            </div>
            <div className="mt-8">
              <InquiryForm />
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
