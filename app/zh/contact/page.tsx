import type { Metadata } from "next";
import { ZhInquiryForm } from "@/components/zh/ZhInquiryForm";
import { socialLinks } from "@/data/socialLinks";

export const metadata: Metadata = {
  title: "联系 Diyuan Apparel 并发送询盘",
  description:
    "联系位于义乌的 Diyuan Apparel，沟通无缝内裤、运动服饰、自有品牌和 OEM/ODM 制造需求。",
  alternates: {
    canonical: "/zh/contact",
    languages: { en: "/contact", "zh-CN": "/zh/contact" },
  },
};

export default function ChineseContactPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="text-sm font-semibold text-slate-600">联系 Diyuan Apparel</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">发送您的无缝服饰项目询盘</h1>
          <p className="mt-6 text-base leading-7 text-slate-600">请说明产品类型、目标市场、预计数量和定制要求，我们将协助评估 OEM/ODM 开发与生产需求。</p>
          <dl className="mt-10 border-t border-slate-300 text-sm">
            <div className="border-b border-slate-300 py-5"><dt className="font-semibold text-slate-950">品牌名称</dt><dd className="mt-2 text-slate-600">Diyuan Apparel</dd></div>
            <div className="border-b border-slate-300 py-5"><dt className="font-semibold text-slate-950">公司主体</dt><dd className="mt-2 text-slate-600">义乌市钟爱服饰有限公司</dd></div>
            <div className="border-b border-slate-300 py-5"><dt className="font-semibold text-slate-950">所在地</dt><dd className="mt-2 text-slate-600">中国浙江省义乌市</dd></div>
          </dl>
          <div className="mt-10">
            <h2 className="text-xl font-bold text-slate-950">直接联系</h2>
            <ul className="mt-5 border-t border-slate-300">
              {socialLinks.map((item) => (
                <li key={item.id} className="grid gap-1 border-b border-slate-300 py-4 sm:grid-cols-[6rem_1fr]">
                  <span className="text-xs font-semibold text-slate-500">{item.label}</span>
                  <a href={item.href} className="w-fit break-all text-sm font-semibold text-slate-950 underline underline-offset-4" target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}>{item.displayValue}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t-4 border-slate-950 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">项目资料</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">请尽量提供完整信息，带 * 的字段为必填项。</p>
          <div className="mt-8"><ZhInquiryForm /></div>
        </div>
      </div>
    </section>
  );
}
