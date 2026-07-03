"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const englishNavigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Factory", href: "/factory" },
  { label: "OEM/ODM", href: "/oem-odm" },
  { label: "Quality Control", href: "/quality-control" },
  { label: "Contact", href: "/contact" },
];

const chineseNavigation = [
  { label: "首页", href: "/zh" },
  { label: "产品", href: "/zh/products" },
  { label: "工厂", href: "/zh/factory" },
  { label: "OEM/ODM", href: "/zh/oem-odm" },
  { label: "质量控制", href: "/zh/quality-control" },
  { label: "联系我们", href: "/zh/contact" },
];

function getLanguageHref(pathname: string, isChinese: boolean) {
  if (isChinese) {
    return pathname.replace(/^\/zh/, "") || "/";
  }

  return pathname === "/" ? "/zh" : `/zh${pathname}`;
}

export function Header() {
  const pathname = usePathname();
  const isChinese = pathname === "/zh" || pathname.startsWith("/zh/");
  const navigation = isChinese ? chineseNavigation : englishNavigation;
  const homeHref = isChinese ? "/zh" : "/";
  const contactHref = isChinese ? "/zh/contact" : "/contact";

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="site-container flex min-h-18 items-center justify-between gap-4 py-4">
        <Link
          href={homeHref}
          className="text-lg font-bold text-slate-950"
          aria-label={isChinese ? "Diyuan Apparel 中文首页" : "Diyuan Apparel home"}
        >
          Diyuan Apparel
        </Link>

        <nav className="hidden lg:block" aria-label={isChinese ? "主导航" : "Main navigation"}>
          <ul className="flex items-center gap-7 text-sm font-medium text-slate-600">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-slate-950">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={getLanguageHref(pathname, isChinese)}
            className="inline-flex min-h-10 items-center justify-center border border-slate-300 px-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-500 hover:bg-slate-50"
          >
            {isChinese ? "English" : "中文"}
          </Link>
          <Link
            href={contactHref}
            className="inline-flex min-h-10 items-center justify-center bg-slate-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            {isChinese ? "发送询盘" : "Send Inquiry"}
          </Link>
        </div>
      </div>

      <nav
        className="site-container overflow-x-auto border-t border-slate-100 py-3 lg:hidden"
        aria-label={isChinese ? "移动端导航" : "Mobile navigation"}
      >
        <ul className="flex min-w-max items-center gap-6 text-sm font-medium text-slate-600">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-slate-950">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
