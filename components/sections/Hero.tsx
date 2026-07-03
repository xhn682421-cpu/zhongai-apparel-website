import Link from "next/link";

const trustPoints = [
  {
    title: "70 Seamless Knitting Machines",
    description: "Digital circular knitting capacity in Yiwu",
  },
  {
    title: "Underwear & Sportswear",
    description: "Focused seamless product manufacturing",
  },
  {
    title: "OEM/ODM Support",
    description: "Samples, customization, and bulk production",
  },
  {
    title: "AQL 2.5 OQC",
    description: "Outgoing inspection based on AQL 2.5",
  },
];

export function Hero() {
  return (
    <section className="bg-white">
      <div className="site-container grid gap-12 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase text-slate-600">
            Yiwu-based OEM/ODM Manufacturer
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.12] text-slate-950 sm:text-5xl lg:text-[3.5rem]">
            Diyuan Apparel: seamless underwear and sportswear manufacturing
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Factory-direct development and production supported by 70 digital
            circular seamless knitting machines, in-house garment processes,
            and structured quality control for private label brands.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Send Inquiry
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center justify-center border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-500 hover:bg-slate-50"
            >
              View Products
            </Link>
          </div>
        </div>

        <div
          className="relative min-h-80 overflow-hidden border border-slate-300 bg-slate-100 sm:min-h-105"
          role="img"
          aria-label="Placeholder for Diyuan Apparel seamless knitting workshop image"
        >
          <div className="absolute inset-0 grid grid-cols-2 opacity-60">
            <div className="border-r border-slate-200 bg-slate-50" />
            <div className="bg-slate-200" />
          </div>
          <div className="absolute inset-x-0 bottom-0 border-t border-slate-300 bg-white/95 p-5">
            <p className="text-sm font-semibold text-slate-900">
              Seamless knitting workshop image
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Replace with a real photo of the 70-machine knitting workshop.
            </p>
          </div>
        </div>
      </div>

      <div className="border-y border-slate-200 bg-slate-50">
        <div className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point, index) => (
            <div
              key={point.title}
              className="border-b border-slate-200 py-6 sm:px-6 sm:nth-[2n+1]:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex gap-3">
                <span
                  className="mt-1.5 size-2 shrink-0 bg-slate-950"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-semibold text-slate-950">
                    {point.title}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {point.description}
                  </p>
                </div>
              </div>
              <span className="sr-only">Trust point {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
