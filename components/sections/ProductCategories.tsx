import Link from "next/link";

const productCategories = [
  {
    name: "Seamless Underwear",
    description:
      "Factory-made seamless underwear with options for fabric, color, sizing, branding, and retail packaging.",
    customers: "Private label brands, importers, and wholesalers",
    href: "/products#seamless-underwear",
    placeholderClass: "bg-slate-100",
  },
  {
    name: "Women's Panties",
    description:
      "Women's seamless panties developed for everyday, no-show, comfort, and private label underwear programs.",
    customers: "Underwear brands, retailers, and wholesalers",
    href: "/products#womens-panties",
    placeholderClass: "bg-gray-100",
  },
  {
    name: "Seamless Activewear",
    description:
      "Coordinated seamless activewear developed for training collections, performance ranges, and custom brand programs.",
    customers: "Activewear brands, sportswear buyers, and distributors",
    href: "/products#seamless-activewear",
    placeholderClass: "bg-zinc-100",
  },
  {
    name: "Sports Bra",
    description:
      "Custom seamless sports bras with flexible support, structure, color, logo, and matching-set development.",
    customers: "Fitness brands, private labels, and product developers",
    href: "/products#sports-bra",
    placeholderClass: "bg-stone-100",
  },
  {
    name: "Yoga Wear",
    description:
      "Seamless yoga wear manufacturing for coordinated collections, including bras, leggings, shorts, and tops.",
    customers: "Yoga wear brands, retailers, and sourcing teams",
    href: "/products#yoga-wear",
    placeholderClass: "bg-neutral-100",
  },
];

export function ProductCategories() {
  return (
    <section
      id="product-categories"
      className="scroll-mt-6 bg-white py-18 sm:py-24"
      aria-labelledby="products-title"
    >
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-slate-600">
            Product Categories
          </p>
          <h2
            id="products-title"
            className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
          >
            Seamless apparel for private label and wholesale programs
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Explore our core product categories for OEM/ODM development and
            factory-direct bulk production.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category, index) => (
            <article
              key={category.name}
              className="flex min-h-full flex-col border border-slate-200 bg-white"
            >
              <div
                className={`relative aspect-[4/3] border-b border-slate-200 ${category.placeholderClass}`}
                role="img"
                aria-label={`${category.name} product image placeholder`}
              >
                <span className="absolute left-4 top-4 text-xs font-semibold text-slate-500">
                  0{index + 1}
                </span>
                <span className="absolute bottom-4 left-4 text-xs text-slate-500">
                  Product image placeholder
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold text-slate-950">
                  {category.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {category.description}
                </p>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Suitable for
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {category.customers}
                  </p>
                </div>

                <Link
                  href={category.href}
                  className="mt-6 inline-flex w-fit text-sm font-semibold text-slate-950 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-600"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
