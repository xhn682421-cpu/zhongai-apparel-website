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
    <header className="sticky top-0 z-50 border-b border-[#d7cabc] bg-[#fffaf3]/95 shadow-[0_10px_34px_rgba(48,39,32,0.07)] backdrop-blur">
      <div className="h-1 bg-[#211b17]" aria-hidden="true" />
      <div className="site-container flex min-h-[88px] items-center justify-between gap-4 py-5">
        <Link
          href={homeHref}
          className="flex shrink-0 flex-col justify-center pr-2 text-[#211c18]"
          aria-label={isChinese ? "Zhongai Apparel 中文首页" : "Zhongai Apparel home"}
        >
          <span className="text-xl font-bold leading-none tracking-[0.01em]">
            Zhongai Apparel
          </span>
          <span className="mt-1 hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a7a69] sm:block">
            Seamless OEM/ODM Factory
          </span>
        </Link>

        <nav
          className="hidden rounded-full border border-[#e4d9cc] bg-[#fffdf8]/80 px-5 py-3 lg:block"
          aria-label={isChinese ? "主导航" : "Main navigation"}
        >
          <ul className="flex items-center gap-7 text-sm font-medium text-[#6d6258]">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-[#211c18]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={getLanguageHref(pathname, isChinese)}
            className="inline-flex min-h-11 items-center justify-center border border-[#cfc2b4] bg-[#fffdf8] px-3 text-sm font-semibold text-[#3d332b] shadow-[0_4px_14px_rgba(48,39,32,0.04)] transition-colors hover:border-[#9d8d7c] hover:bg-[#f0e7da]"
          >
            {isChinese ? "English" : "中文"}
          </Link>
          <Link
            href={contactHref}
            className="inline-flex min-h-11 items-center justify-center bg-[#211b17] px-4 text-sm font-semibold text-[#fffaf3] shadow-[0_10px_22px_rgba(33,27,23,0.14)] transition-colors hover:bg-[#3b3029]"
          >
            {isChinese ? "发送询盘" : "Send Inquiry"}
          </Link>
        </div>
      </div>

      <nav
        className="site-container overflow-x-auto border-t border-[#e8ded3] py-3 lg:hidden"
        aria-label={isChinese ? "移动端导航" : "Mobile navigation"}
      >
        <ul className="flex min-w-max items-center gap-5 pr-4 text-sm font-medium text-[#6d6258]">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="whitespace-nowrap transition-colors hover:text-[#211c18]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
