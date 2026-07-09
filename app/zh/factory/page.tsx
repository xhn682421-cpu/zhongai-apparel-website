import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Beaker,
  Cog,
  Factory,
  Images,
  ScanLine,
  Scissors,
  Shirt,
  Tags,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "义乌无缝内裤与运动服饰工厂",
  description:
    "了解钟爱服饰 Zhongai Apparel 的 70 台数字圆形无缝针织机、工厂车间、裁剪缝制车间、实验室、水洗设备、验针区和产品展示室。",
  alternates: {
    canonical: "/zh/factory",
    languages: { en: "/factory", "zh-CN": "/zh/factory" },
  },
};

const facilities: Array<{ title: string; description: string; icon: LucideIcon }> = [
  { title: "70 台数字圆形无缝针织机", description: "支持无缝内裤、运动文胸、瑜伽服、运动上衣和套装类产品开发与大货生产。", icon: Cog },
  { title: "工厂整体样貌", description: "后续可用于展示工厂外观、入口或整体生产环境，增强真实工厂感。", icon: Factory },
  { title: "工厂车间", description: "展示无缝针织、成衣准备、整理和包装前检查等车间场景。", icon: Images },
  { title: "切割和缝制车间", description: "为需要后续结构处理的产品提供裁剪、缝制、组装和成衣加工支持。", icon: Scissors },
  { title: "热封 Logo 和洗标支持", description: "根据自有品牌和 OEM/ODM 订单要求提供热封 Logo 与洗标应用支持。", icon: Tags },
  { title: "实验室和水洗设备", description: "用于样品评估、材料检查和生产准备相关支持。", icon: Beaker },
  { title: "验针区", description: "包装和出货准备前进行验针检查。", icon: ScanLine },
  { title: "女士内裤展示室", description: "用于查看女士内裤样品结构、面料手感和开发方向。", icon: Shirt },
  { title: "运动服饰展示室", description: "展示运动文胸、瑜伽服、运动上衣和无缝运动服饰样品。", icon: Images },
];

const photoPlaceholders = [
  { title: "工厂整体样貌", note: "后续替换为工厂外观、入口或整体环境照片。", className: "lg:col-span-7 lg:row-span-2 min-h-96", tone: "bg-[#d5c8b7] text-[#211c18]" },
  { title: "无缝针织车间", note: "展示 70 台数字圆形无缝针织机和生产现场。", className: "lg:col-span-5 min-h-60", tone: "bg-[#f0e7da] text-[#211c18]" },
  { title: "女士内裤展示室", note: "展示女士内裤样品、结构和开发参考。", className: "lg:col-span-3 min-h-60", tone: "bg-[#302720] text-[#f7f1e7]" },
  { title: "运动服饰展示室", note: "展示运动文胸、瑜伽服和运动上衣样品。", className: "lg:col-span-2 min-h-60", tone: "bg-[#b9a58f] text-[#211c18]" },
];

export default function ChineseFactoryPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#211b17] py-16 text-[#f7f1e7] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">义乌生产基地</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              无缝内裤与运动服饰工厂能力
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#cfc3b5]">
              钟爱服饰 Zhongai Apparel 是一家位于义乌的无缝内裤与运动服饰 OEM/ODM 工厂，将数字无缝针织、成衣加工、热封 Logo / 洗标支持、实验室和水洗设备、验针及展示室结合，用于支持品牌客户项目。
            </p>
            <Link href="/zh/quality-control" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#b9aa9a] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-white/10">
              查看质量控制
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <h2 className="text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">生产设施与配套流程</h2>
            <p className="text-base leading-7 text-[#6f655c]">
              工厂流程覆盖无缝针织、裁剪缝制、成衣整理、检验与包装准备。染色和后整支持由合格生产伙伴根据订单要求配合完成。
            </p>
          </MotionReveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map(({ title, description, icon: Icon }, index) => (
              <MotionReveal key={title} delay={index * 0.04}>
                <article className="group min-h-64 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(54,43,34,0.09)]">
                  <div className="flex items-center justify-between">
                    <Icon className="size-5 text-[#302720]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#9a8a79]">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-[#211c18]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6c6259]">{description}</p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211b17] py-16 text-[#f7f1e7] sm:py-24">
        <div className="site-container">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">真实工厂图片位</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
              后续可替换为工厂、车间、机器和展示室实拍图
            </h2>
          </MotionReveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
            {photoPlaceholders.map(({ title, note, className, tone }, index) => (
              <MotionReveal key={title} className={className} delay={index * 0.06}>
                <div className={`relative flex h-full min-h-[inherit] flex-col justify-between overflow-hidden border border-white/10 p-6 ${tone}`} role="img" aria-label={`${title}图片占位`}>
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_45%,rgba(0,0,0,0.08))]" />
                  <span className="relative z-10 w-fit border border-current/20 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] opacity-70">图片占位</span>
                  <div className="relative z-10 mt-20">
                    <p className="text-xl font-semibold">{title}</p>
                    <p className="mt-2 max-w-sm text-sm leading-6 opacity-75">{note}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
