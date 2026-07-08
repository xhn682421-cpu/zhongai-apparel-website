"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeSocialLinks } from "@/data/socialLinks";

const englishProducts = [
  ["Seamless Underwear", "/products#seamless-underwear"],
  ["Women's Panties", "/products#womens-panties"],
  ["Seamless Activewear", "/products#seamless-activewear"],
  ["Sports Bra", "/products#sports-bra"],
  ["Yoga Wear", "/products#yoga-wear"],
];

const chineseProducts = [
  ["无缝女士内裤", "/zh/products#seamless-underwear"],
  ["运动文胸", "/zh/products#sports-bra"],
  ["无缝瑜伽服", "/zh/products#yoga-wear"],
  ["无缝运动上衣", "/zh/products#seamless-tops"],
  ["运动服饰套装", "/zh/products#activewear-sets"],
];

const englishCompany = [
  ["Send an Inquiry", "/contact"],
  ["OEM/ODM Service", "/oem-odm"],
  ["Factory Capability", "/factory"],
  ["Quality Control", "/quality-control"],
];

const chineseCompany = [
  ["发送询盘", "/zh/contact"],
  ["OEM/ODM 服务", "/zh/oem-odm"],
  ["工厂能力", "/zh/factory"],
  ["质量控制", "/zh/quality-control"],
];

export function Footer() {
  const pathname = usePathname();
  const isChinese = pathname === "/zh" || pathname.startsWith("/zh/");
  const products = isChinese ? chineseProducts : englishProducts;
  const companyLinks = isChinese ? chineseCompany : englishCompany;

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="site-container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div className="max-w-md">
          <Link href={isChinese ? "/zh" : "/"} className="text-lg font-bold text-white">
            Diyuan Apparel
          </Link>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            {isChinese
              ? "位于义乌的无缝内裤与运动服饰制造商，配备 70 台数字圆形无缝针织机，提供 OEM/ODM 定制支持。"
              : "Yiwu-based seamless underwear and sportswear manufacturing with 70 digital circular seamless knitting machines and OEM/ODM support."}
          </p>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            {isChinese ? "义乌市钟爱服饰有限公司" : "Yiwu Love Clothing Co., Ltd."}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{isChinese ? "产品" : "Products"}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {products.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{isChinese ? "公司" : "Company"}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {companyLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{isChinese ? "联系我们" : "Connect"}</h2>
          {activeSocialLinks.length > 0 ? (
            <ul className="mt-4 space-y-3 text-sm">
              {activeSocialLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-6 text-slate-500">
              {isChinese
                ? "正式联系渠道确认后更新。"
                : "Official contact channels will be updated after confirmation."}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="site-container py-5 text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Diyuan Apparel. {isChinese ? "保留所有权利。" : "All rights reserved."}
        </div>
      </div>
    </footer>
  );
}
