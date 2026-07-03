import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "Seamless Underwear & Activewear Products",
  description:
    "Explore seamless underwear, women's panties, activewear, sports bras, and yoga wear for OEM/ODM and private label manufacturing in China.",
  alternates: {
    canonical: "/products",
    languages: { en: "/products", "zh-CN": "/zh/products" },
  },
};

const products = [
  {
    id: "seamless-underwear",
    name: "Seamless Underwear",
    description:
      "Seamless underwear manufacturing for comfort-focused, no-show, everyday, and private label collections.",
    customization: "Yarn, fabric composition, color, size, waistband, logo, label, and packaging",
    customers: "Underwear brands, importers, wholesalers, and retail programs",
  },
  {
    id: "womens-panties",
    name: "Women's Panties",
    description:
      "Women's seamless panties developed for different rises, coverage, surface structures, and market positioning.",
    customization: "Style, knit structure, color, size range, logo, wash label, and private label packing",
    customers: "Private label underwear brands, retailers, and distributors",
  },
  {
    id: "seamless-activewear",
    name: "Seamless Activewear",
    description:
      "Seamless activewear for training and performance collections, including coordinated tops, leggings, and shorts.",
    customization: "Knit zones, fabric blend, color, sizing, logo placement, labels, and collection packaging",
    customers: "Activewear brands, sportswear buyers, and product developers",
  },
  {
    id: "sports-bra",
    name: "Sports Bra",
    description:
      "Seamless sports bra development for private label fitness, studio, and coordinated activewear ranges.",
    customization: "Support structure, straps, pads, color, size, heat transfer logo, wash label, and packaging",
    customers: "Fitness brands, yoga brands, sportswear retailers, and wholesalers",
  },
  {
    id: "yoga-wear",
    name: "Yoga Wear",
    description:
      "Seamless yoga wear production for bras, leggings, shorts, and tops designed as individual styles or matching sets.",
    customization: "Fabric hand feel, knit texture, color, size, logo, label, and branded packing",
    customers: "Yoga wear brands, studio labels, retailers, and sourcing teams",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Range"
        title="Seamless apparel manufacturing for private label programs"
        description="Diyuan Apparel supports product development and bulk production across seamless underwear and sportswear categories for overseas brands, wholesalers, and sourcing teams."
        secondaryHref="/oem-odm"
        secondaryLabel="Get OEM/ODM Support"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="site-container space-y-8">
          {products.map((product, index) => (
            <article
              id={product.id}
              key={product.id}
              className="scroll-mt-6 border-t border-slate-300 pt-8"
            >
              <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14">
                <div
                  className="flex aspect-[4/3] items-end bg-slate-100 p-5 text-xs font-semibold text-slate-500"
                  role="img"
                  aria-label={`${product.name} image placeholder`}
                >
                  0{index + 1} / Product image placeholder
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                    {product.name}
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
                    {product.description}
                  </p>
                  <dl className="mt-6 grid gap-5 border-y border-slate-200 py-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase text-slate-500">
                        Customization
                      </dt>
                      <dd className="mt-2 text-sm leading-6 text-slate-700">
                        {product.customization}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase text-slate-500">
                        Suitable For
                      </dt>
                      <dd className="mt-2 text-sm leading-6 text-slate-700">
                        {product.customers}
                      </dd>
                    </div>
                  </dl>
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="mt-6 inline-flex min-h-11 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                  >
                    Send Inquiry
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PageCTA
        title="Discuss a product category with our team"
        description="Share a reference style, specification sheet, target quantity, and customization requirements for an initial manufacturing review."
      />
    </>
  );
}
