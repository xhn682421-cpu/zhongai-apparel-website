import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-1 items-center bg-slate-50 py-20 sm:py-28">
      <div className="site-container">
        <p className="text-sm font-semibold uppercase text-slate-500">
          Seamless Apparel Manufacturer in Yiwu, China
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
          Factory-direct seamless apparel manufacturing for global brands
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          OEM/ODM support for seamless underwear, activewear, sports bras, yoga
          wear, and private label collections.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
        >
          Discuss Your Project
        </Link>
      </div>
    </section>
  );
}
