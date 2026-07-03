const qualityChecks = [
  {
    title: "Yarn Inspection",
    description:
      "Yarn and material details are checked before knitting preparation begins.",
  },
  {
    title: "Raw White Fabric Inspection",
    description:
      "Raw white fabric is subject to 100% inspection before dyeing and finishing coordination.",
  },
  {
    title: "Dyed Fabric Inspection",
    description:
      "Dyed fabric is subject to 100% inspection before the next garment production stage.",
  },
  {
    title: "Finished Garment Inspection",
    description:
      "Finished garments are subject to 100% inspection for workmanship and confirmed order details.",
  },
  {
    title: "AQL 2.5 Outgoing Inspection",
    description:
      "Outgoing quality control is carried out based on AQL 2.5 before shipment release.",
  },
  {
    title: "Needle Detection",
    description:
      "Needle detection supports final product safety checks before packing and shipment preparation.",
  },
];

const inspectionStages = [
  "Yarn & Material",
  "Raw White Fabric 100%",
  "Dyed Fabric 100%",
  "Garment 100% + AQL 2.5 OQC",
];

export function QualityControl() {
  return (
    <section
      className="border-b border-slate-200 bg-slate-50 py-18 sm:py-24"
      aria-labelledby="quality-control-title"
    >
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-600">
              Order Inspection
            </p>
            <h2
              id="quality-control-title"
              className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
            >
              Quality Control
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Our quality process covers yarn and material checking, 100% raw
            white fabric inspection, 100% dyed fabric inspection, 100% final
            garment inspection, AQL 2.5 OQC, and needle detection.
          </p>
        </div>

        <div className="mt-12">
          <p className="text-xs font-semibold uppercase text-slate-500">
            Inspection Flow
          </p>
          <ol className="mt-4 grid border-y border-slate-300 sm:grid-cols-2 lg:grid-cols-4">
            {inspectionStages.map((stage, index) => (
              <li
                key={stage}
                className="flex min-h-20 items-center gap-4 border-b border-slate-300 py-4 sm:px-5 sm:nth-[2n+1]:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <span className="flex size-8 shrink-0 items-center justify-center bg-slate-900 text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span className="text-sm font-semibold leading-6 text-slate-900">
                  {stage}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 grid border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
          {qualityChecks.map((check) => (
            <article
              key={check.title}
              className="border-b border-slate-300 py-7 sm:px-6 sm:nth-[2n+1]:border-r lg:border-r lg:nth-[3n+1]:pl-0 lg:nth-[3n]:border-r-0 lg:nth-[3n]:pr-0"
            >
              <h3 className="text-lg font-semibold text-slate-950">
                {check.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {check.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
