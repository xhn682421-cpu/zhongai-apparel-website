import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Send Inquiry",
  secondaryHref,
  secondaryLabel,
}: PageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="site-container grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase text-slate-600">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>
        </div>
        <div>
          <p className="text-base leading-7 text-slate-600">{description}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="inline-flex min-h-12 items-center justify-center border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-950 transition-colors hover:border-slate-500 hover:bg-slate-100"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
