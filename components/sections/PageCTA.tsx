import Link from "next/link";

type PageCTAProps = {
  title: string;
  description: string;
  eyebrow?: string;
  buttonHref?: string;
  buttonLabel?: string;
};

export function PageCTA({
  title,
  description,
  eyebrow = "Project Discussion",
  buttonHref = "/contact",
  buttonLabel = "Send Inquiry",
}: PageCTAProps) {
  return (
    <section className="border-y border-slate-300 bg-slate-100 py-14 sm:py-16">
      <div className="site-container flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-slate-600">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-950">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {description}
          </p>
        </div>
        <Link
          href={buttonHref}
          className="inline-flex min-h-12 shrink-0 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
