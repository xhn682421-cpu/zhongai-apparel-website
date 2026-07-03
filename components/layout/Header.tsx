import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Factory", href: "/factory" },
  { label: "OEM/ODM", href: "/oem-odm" },
  { label: "Quality Control", href: "/quality-control" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="site-container flex min-h-18 items-center justify-between gap-6 py-4">
        <Link
          href="/"
          className="text-lg font-bold text-slate-950"
          aria-label="Diyuan Apparel home"
        >
          Diyuan Apparel
        </Link>

        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className="flex items-center gap-7 text-sm font-medium text-slate-600">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-slate-950"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contact"
          className="inline-flex min-h-10 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
        >
          Send Inquiry
        </Link>
      </div>

      <nav
        className="site-container overflow-x-auto border-t border-slate-100 py-3 lg:hidden"
        aria-label="Mobile navigation"
      >
        <ul className="flex min-w-max items-center gap-6 text-sm font-medium text-slate-600">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="transition-colors hover:text-slate-950"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
