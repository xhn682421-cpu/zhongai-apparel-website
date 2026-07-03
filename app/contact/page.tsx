import type { Metadata } from "next";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { socialLinks } from "@/data/socialLinks";

export const metadata: Metadata = {
  title: "Contact Seamless Apparel Manufacturer",
  description:
    "Contact Diyuan Apparel in Yiwu, China for seamless underwear, activewear, sportswear, private label, and OEM/ODM manufacturing inquiries.",
  alternates: {
    canonical: "/contact",
    languages: { en: "/contact", "zh-CN": "/zh/contact" },
  },
};

export default function ContactPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase text-slate-600">
            Contact Diyuan Apparel
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
            Send your seamless apparel inquiry
          </h1>
          <p className="mt-6 text-base leading-7 text-slate-600">
            Tell us about your product category, target market, quantity, and
            customization requirements. Our team can review your project for
            OEM/ODM development and production support.
          </p>

          <dl className="mt-10 border-t border-slate-300 text-sm">
            <div className="border-b border-slate-300 py-5">
              <dt className="font-semibold text-slate-950">Company Name</dt>
              <dd className="mt-2 text-slate-600">Diyuan Apparel</dd>
            </div>
            <div className="border-b border-slate-300 py-5">
              <dt className="font-semibold text-slate-950">Legal Company</dt>
              <dd className="mt-2 text-slate-600">
                Yiwu Love Clothing Co., Ltd.
              </dd>
            </div>
            <div className="border-b border-slate-300 py-5">
              <dt className="font-semibold text-slate-950">Location</dt>
              <dd className="mt-2 text-slate-600">Yiwu, Zhejiang, China</dd>
            </div>
          </dl>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-slate-950">Direct Contact</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Use the inquiry form or contact our team through the channel that
              works best for your sourcing project.
            </p>
            <ul className="mt-5 border-t border-slate-300">
              {socialLinks.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-1 border-b border-slate-300 py-4 sm:grid-cols-[6rem_1fr]"
                >
                  <span className="text-xs font-semibold uppercase text-slate-500">
                    {item.label}
                  </span>
                  <a
                    href={item.href}
                    className="w-fit break-all text-sm font-semibold text-slate-950 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-600"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {item.displayValue}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t-4 border-slate-950 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">Project Details</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Share as much detail as possible for a more useful initial project
            review. Fields marked with * are required.
          </p>
          <div className="mt-8">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
