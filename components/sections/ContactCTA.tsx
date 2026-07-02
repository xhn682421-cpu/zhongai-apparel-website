import Link from "next/link";

const projectSupport = [
  "OEM/ODM development support",
  "Fabric, color, logo, and packaging customization",
  "Support for private label and wholesale orders",
];

export function ContactCTA() {
  return (
    <section
      className="border-y border-slate-300 bg-slate-100 py-18 sm:py-24"
      aria-labelledby="contact-cta-title"
    >
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-600">
              Discuss Your Requirements
            </p>
            <h2
              id="contact-cta-title"
              className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
            >
              Start Your Seamless Apparel Project
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
              Tell us your product idea, target market, fabric preference,
              quantity, and customization needs. Our team can help review your
              requirements and provide OEM/ODM support.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Send Inquiry
            </Link>
            <Link
              href="#product-categories"
              className="inline-flex min-h-12 items-center justify-center border border-slate-400 bg-white px-6 text-sm font-semibold text-slate-950 transition-colors hover:border-slate-600 hover:bg-slate-50"
            >
              View Product Categories
            </Link>
          </div>
        </div>

        <ul className="mt-10 grid border-t border-slate-300 sm:grid-cols-3">
          {projectSupport.map((item) => (
            <li
              key={item}
              className="flex min-h-20 items-center gap-3 border-b border-slate-300 py-4 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
            >
              <span className="size-2 shrink-0 bg-slate-950" aria-hidden="true" />
              <span className="text-sm font-semibold leading-6 text-slate-800">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
