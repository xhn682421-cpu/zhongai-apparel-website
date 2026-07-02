const processSteps = [
  {
    title: "Inquiry & Requirement Review",
    description:
      "Share your target product, order quantity, market requirements, customization needs, and expected schedule.",
  },
  {
    title: "Style / Sample Reference",
    description:
      "Provide a reference sample, specification sheet, technical drawing, or product concept for initial review.",
  },
  {
    title: "Fabric, Color & Size Confirmation",
    description:
      "Confirm material direction, color options, size range, logo method, labels, and packaging details.",
  },
  {
    title: "Sample Development",
    description:
      "A development sample is prepared for fit, construction, appearance, and customization review before approval.",
  },
  {
    title: "Bulk Production",
    description:
      "Approved specifications are coordinated for material preparation, seamless knitting, finishing, and assembly.",
  },
  {
    title: "Quality Inspection",
    description:
      "Production and finished goods are checked against the confirmed order requirements before packing.",
  },
  {
    title: "Packaging & Shipment",
    description:
      "Products are packed according to the agreed private label requirements and prepared for shipment coordination.",
  },
];

export function OemProcess() {
  return (
    <section
      className="border-b border-slate-200 bg-white py-18 sm:py-24"
      aria-labelledby="oem-process-title"
    >
      <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm font-semibold uppercase text-slate-600">
            Custom Development
          </p>
          <h2
            id="oem-process-title"
            className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
          >
            OEM/ODM Process
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
            From inquiry to shipment, we support overseas brands through sample
            development, material confirmation, bulk production, quality
            inspection, and packaging.
          </p>
        </div>

        <ol className="border-t border-slate-300">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="grid gap-3 border-b border-slate-300 py-6 sm:grid-cols-[5rem_1fr] sm:gap-6 sm:py-7"
            >
              <span className="text-xs font-semibold uppercase text-slate-500">
                Step {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
