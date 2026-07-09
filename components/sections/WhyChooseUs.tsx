const advantages = [
  {
    title: "Yiwu-based Production",
    description:
      "Direct coordination with our Yiwu production team supports clearer development, order follow-up, and bulk manufacturing.",
  },
  {
    title: "OEM/ODM Development Support",
    description:
      "Support for sample development, specification review, product adjustments, and preparation for bulk production.",
  },
  {
    title: "Underwear & Sportswear Focus",
    description:
      "Production focused on seamless underwear, activewear, sports bras, yoga wear, and related knit products.",
  },
  {
    title: "Flexible Customization",
    description:
      "Options for fabric, color, sizing, logo application, labels, and packaging to match your brand requirements.",
  },
  {
    title: "Structured Quality Control",
    description:
      "Raw white fabric, dyed fabric, and final garments undergo 100% inspection, supported by AQL 2.5 outgoing quality control.",
  },
  {
    title: "Built for B2B Orders",
    description:
      "A practical manufacturing service for private label programs, wholesale orders, and sourcing projects.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="border-y border-slate-200 bg-slate-50 py-18 sm:py-24"
      aria-labelledby="why-choose-title"
    >
      <div className="site-container grid gap-12 lg:grid-cols-[0.85fr_1.65fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase text-slate-600">
            Manufacturing Advantages
          </p>
          <h2
            id="why-choose-title"
            className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
          >
            Why Choose Zhongai Apparel
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
            We help private label brands and sourcing teams develop seamless
            underwear and sportswear with factory-direct production, flexible
            customization, and documented quality checks.
          </p>
        </div>

        <div className="grid border-t border-slate-300 sm:grid-cols-2">
          {advantages.map((advantage, index) => (
            <article
              key={advantage.title}
              className="border-b border-slate-300 py-6 sm:px-6 sm:nth-[2n+1]:border-r sm:nth-[2n+1]:pl-0"
            >
              <p className="text-xs font-semibold text-slate-500">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">
                {advantage.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {advantage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
