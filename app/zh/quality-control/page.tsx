import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "无缝服饰质量控制与 AQL 2.5 OQC",
  description:
    "了解纱线检验、原白布 100% 检验、染色布 100% 检验、成衣 100% 检验、AQL 2.5 OQC 和验针流程。",
  alternates: {
    canonical: "/zh/quality-control",
    languages: { en: "/quality-control", "zh-CN": "/zh/quality-control" },
  },
};

const checks = [
  ["纱线检验", "在无缝针织准备和生产设置前核对纱线及材料信息。"],
  ["材料检查", "根据确认样品和订单要求核对相关材料细节。"],
  ["原白布 100% 检验", "染色与后整协调前对原白布进行 100% 检验。"],
  ["染色布 100% 检验", "裁剪、缝制和成衣整理前对染色布进行 100% 检验。"],
  ["成衣 100% 检验", "对成衣工艺和订单确认细节进行 100% 检验。"],
  ["OQC AQL 2.5", "订单放行前依据 AQL 2.5 进行出货质量抽检。"],
  ["验针", "包装和出货准备前进行验针检查。"],
];

export default function ChineseQualityPage() {
  return (
    <>
      <PageHero eyebrow="检验流程" title="从纱线准备到出货检验的质量控制" description="质量流程覆盖材料、面料、成衣生产、包装准备和最终订单放行的关键检查节点。" primaryHref="/zh/contact" primaryLabel="联系我们" secondaryHref="/zh/factory" secondaryLabel="查看工厂" />
      <section className="bg-white py-16 sm:py-20">
        <div className="site-container grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div><h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">关键生产节点检验</h2><p className="mt-5 text-base leading-7 text-slate-600">检验要求依据确认样品、规格和订单细节执行，买方的专项测试要求应在生产前确认。</p></div>
          <ol className="border-t border-slate-300">
            {checks.map(([title, description], index) => (
              <li key={title} className="grid gap-3 border-b border-slate-300 py-6 sm:grid-cols-[4rem_1fr] sm:gap-6">
                <span className="text-xs text-slate-500">0{index + 1}</span><div><h3 className="text-lg font-semibold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-slate-900 py-12 text-white">
        <div className="site-container grid gap-px bg-slate-700 sm:grid-cols-3">
          {[["100%", "原白布检验"], ["100%", "染色布与成衣检验"], ["AQL 2.5", "出货质量控制依据"]].map(([value, label]) => <div key={label} className="bg-slate-900 p-6"><p className="text-3xl font-bold">{value}</p><p className="mt-2 text-sm text-slate-300">{label}</p></div>)}
        </div>
      </section>
      <PageCTA eyebrow="项目沟通" title="说明您的产品与检验要求" description="请提供目标市场、产品规格、包装标准和买方专项检验要求。" buttonHref="/zh/contact" buttonLabel="联系我们" />
    </>
  );
}
