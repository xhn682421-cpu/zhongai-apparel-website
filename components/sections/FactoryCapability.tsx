const capabilities = [
  {
    title: "Seamless Knitting Production",
    description:
      "Production support for seamless underwear, activewear, sports bras, yoga wear, and related knit apparel.",
  },
  {
    title: "Sample Development",
    description:
      "Sample preparation based on product references, specifications, material choices, and branding requirements.",
  },
  {
    title: "Bulk Order Manufacturing",
    description:
      "Production coordination for approved styles, including material preparation, knitting, finishing, and order follow-up.",
  },
  {
    title: "Quality Inspection",
    description:
      "Checks during key production stages and before packing to confirm workmanship and order specifications.",
  },
  {
    title: "Packaging Support",
    description:
      "Support for labels, hangtags, polybags, size identification, and other private label packaging requirements.",
  },
  {
    title: "OEM/ODM Coordination",
    description:
      "Clear coordination across product development, customization details, samples, production, and delivery preparation.",
  },
];

const processSteps = [
  "Inquiry",
  "Sample Development",
  "Production",
  "Quality Check",
  "Packaging",
  "Shipment",
];

export function FactoryCapability() {
  return (
    <section className="bg-white pt-18 sm:pt-24" aria-labelledby="capability-title">
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-600">
              Production Overview
            </p>
            <h2
              id="capability-title"
              className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
            >
              Factory Capability
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Our production process supports seamless knitting, sample
            development, bulk production, quality inspection, and packaging for
            private label and OEM/ODM orders.
          </p>
        </div>

        <div className="mt-12 grid border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <article
              key={capability.title}
              className="border-b border-slate-300 py-7 sm:px-6 sm:nth-[2n+1]:border-r lg:border-r lg:nth-[3n+1]:pl-0 lg:nth-[3n]:border-r-0 lg:nth-[3n]:pr-0"
            >
              <div className="flex items-start gap-4">
                <span className="text-xs font-semibold text-slate-500">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {capability.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-18 bg-slate-900 py-10 text-white sm:mt-24">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase text-slate-400">
            Production Process
          </p>
          <ol className="mt-6 grid gap-px bg-slate-700 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((step, index) => (
              <li key={step} className="min-h-28 bg-slate-900 p-5">
                <span className="text-xs font-semibold text-slate-400">
                  Step {index + 1}
                </span>
                <p className="mt-3 text-sm font-semibold leading-6 text-white">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
