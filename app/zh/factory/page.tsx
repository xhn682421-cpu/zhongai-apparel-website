import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "义乌无缝内裤与运动服饰工厂",
  description:
    "了解义乌市钟爱服饰有限公司的 70 台数字圆形无缝针织机、裁剪缝制车间、实验室、水洗设备和产品展示室。",
  alternates: {
    canonical: "/zh/factory",
    languages: { en: "/factory", "zh-CN": "/zh/factory" },
  },
};

const facilities = [
  ["70 台数字圆形无缝针织机", "支持无缝内裤、运动服饰、运动文胸、瑜伽服和无缝针织上衣的开发与大货生产。"],
  ["裁剪与缝制车间", "为需要后续结构处理的产品提供裁剪、缝制、组装和成衣加工支持。"],
  ["热转印 Logo 与洗水标", "根据自有品牌和 OEM/ODM 订单要求提供热转印 Logo 与洗水标应用支持。"],
  ["整理、水洗与实验室", "整理台、水洗设备和实验室设备用于样品评估与生产过程支持。"],
  ["质量检验与验针", "关键质量检查、成衣检验和验针用于包装和出货前确认。"],
  ["女士内裤与运动服饰展示室", "展示室用于查看产品方向、结构、工艺和开发参考。"],
];

export default function ChineseFactoryPage() {
  return (
    <>
      <PageHero eyebrow="义乌生产基地" title="无缝内裤与运动服饰工厂能力" description="Diyuan Apparel 将数字无缝针织与成衣加工、品牌标识、质量检验和 OEM/ODM 项目协调相结合。" primaryHref="/zh/contact" primaryLabel="发送询盘" secondaryHref="/zh/quality-control" secondaryLabel="查看质量控制" />
      <section className="bg-white py-16 sm:py-20">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">生产设施与配套流程</h2>
            <p className="text-base leading-7 text-slate-600">工厂流程覆盖无缝针织、成衣加工、整理、检验和包装准备。染色与后整支持由合格生产伙伴根据订单要求配合完成。</p>
          </div>
          <div className="mt-12 grid border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map(([title, description], index) => (
              <article key={title} className="border-b border-slate-300 py-7 sm:px-6">
                <p className="text-xs text-slate-500">0{index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["无缝针织车间", "裁剪与缝制", "实验室与水洗", "产品展示室"].map((label) => (
              <div key={label} className="flex aspect-[4/3] items-end bg-slate-100 p-5 text-xs text-slate-500" role="img" aria-label={`${label}图片占位`}>{label}图片占位</div>
            ))}
          </div>
        </div>
      </section>
      <PageCTA eyebrow="项目沟通" title="与 Diyuan Apparel 沟通生产需求" description="请说明产品类型、参考款式、预计数量和所需成衣工艺，我们将进行初步工厂评估。" buttonHref="/zh/contact" buttonLabel="发送询盘" />
    </>
  );
}
