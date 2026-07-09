import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Layers3,
  PackageCheck,
  Palette,
  Ruler,
  Shirt,
  Tags,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "无缝服饰 OEM/ODM 定制服务",
  description:
    "钟爱服饰 Zhongai Apparel 提供面料定制、颜色定制、尺码开发、Logo / 洗标定制、包装定制、样衣开发和大货生产等无缝服饰 OEM/ODM 支持。",
  alternates: {
    canonical: "/zh/oem-odm",
    languages: { en: "/oem-odm", "zh-CN": "/zh/oem-odm" },
  },
};

const services: Array<{ title: string; description: string; icon: LucideIcon }> = [
  { title: "面料定制", description: "根据产品用途评估面料成分、手感、弹性、针织结构和穿着场景。", icon: Layers3 },
  { title: "颜色定制", description: "在生产前确认颜色方向、色卡要求和订单配色需求。", icon: Palette },
  { title: "尺码开发", description: "根据目标市场支持尺码范围、关键尺寸和级差评估。", icon: Ruler },
  { title: "Logo / 洗标定制", description: "支持热封 Logo、洗标和已确认的品牌细节。", icon: Tags },
  { title: "包装定制", description: "配合胶袋、吊牌、尺码标识和自有品牌包装要求。", icon: PackageCheck },
  { title: "样衣开发", description: "根据参考样、规格表、图稿或产品概念进行样衣开发和评估。", icon: Shirt },
  { title: "大货生产", description: "确认规格后进入备料、无缝针织、成衣加工、检验和包装流程。", icon: Boxes },
];

const workflow = [
  "询盘与需求评估",
  "参考款 / 技术资料确认",
  "面料、颜色与尺码确认",
  "样衣开发与确认",
  "大货生产",
  "质量检验",
  "包装与出货",
];

export default function ChineseOemPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#f5efe5] py-16 text-[#211c18] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">自有品牌制造</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              从产品想法到大货出运的 OEM/ODM 支持
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#6f655c]">
              为品牌客户提供产品评估、样衣开发、灵活定制、大货生产、质量检验和包装协调，适合无缝内裤与运动服饰项目沟通。
            </p>
            <Link href="/zh/contact" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-[#3b3029]">
              获取 OEM/ODM 方案
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">定制范围</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              面向自有品牌项目的实用定制模块
            </h2>
          </MotionReveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, description, icon: Icon }, index) => (
              <MotionReveal key={title} delay={index * 0.04}>
                <article className="group min-h-58 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(54,43,34,0.09)]">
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
        <div className="site-container grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">项目流程</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">从询盘到出货</h2>
            <p className="mt-5 text-base leading-7 text-[#cfc3b5]">
              每个项目会根据产品复杂度、材料可用性、数量、定制要求和生产安排进行评估。
            </p>
          </MotionReveal>
          <ol className="space-y-4">
            {workflow.map((step, index) => (
              <MotionReveal key={step} delay={index * 0.04}>
                <li className="grid gap-4 border border-white/10 bg-white/[0.04] p-5 sm:grid-cols-[4rem_1fr]">
                  <span className="text-xs font-semibold text-[#b9aa9a]">步骤 {String(index + 1).padStart(2, "0")}</span>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#c8b49f]" aria-hidden="true" />
                    <span className="font-semibold text-[#fffaf3]">{step}</span>
                  </div>
                </li>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
