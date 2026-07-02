import Link from "next/link";

const productLinks = [
  { label: "Seamless Underwear", href: "/products/seamless-underwear" },
  { label: "Seamless Activewear", href: "/products/seamless-activewear" },
  { label: "Sports Bras", href: "/products/sports-bras" },
  { label: "Yoga Wear", href: "/products/yoga-wear" },
];

const contactLinks = [
  { label: "Send an Inquiry", href: "/contact" },
  { label: "OEM/ODM Service", href: "/oem-odm" },
  { label: "About Our Factory", href: "/factory" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="site-container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-md">
          <Link href="/" className="text-lg font-bold text-white">
            Yiwu Seamless
          </Link>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Factory-direct seamless apparel manufacturing in Yiwu, China, with
            OEM/ODM support for underwear, activewear, yoga wear, and private
            label collections.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Products</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {productLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {contactLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="site-container py-5 text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Yiwu Seamless. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
