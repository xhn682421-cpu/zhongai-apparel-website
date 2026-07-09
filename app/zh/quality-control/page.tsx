import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Images,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  Spool,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "无缝服饰质量控制与 AQL 2.5 OQC",
  description:
    "了解纱线检验、材料检测、原白布 100% 检验、染色布 100% 检验、成衣 100% 检验、OQC AQL 2.5 和验针流程。",
  alternates: {
    canonical: "/zh/quality-control",
    languages: { en: "/quality-control", "zh-CN": "/zh/quality-control" },
  },
};

const checks: Array<{ title: string; description: string; icon: LucideIcon }> = [
  { title: "纱线检验", description: "在无缝针织准备和生产设置前核对纱线及材料信息。", icon: Spool },
  { title: "材料检测", description: "根据确认样品和订单要求核对相关材料细节。", icon: ClipboardCheck },
  { title: "原白布 100% 检验", description: "染色与后整协调前对原白布进行 100% 检验。", icon: CheckCircle2 },
  { title: "染色布 100% 检验", description: "裁剪、缝制和成衣整理前对染色布进行 100% 检验。", icon: CheckCircle2 },
  { title: "成衣 100% 检验", description: "对成衣工艺和订单确认细节进行 100% 检验。", icon: ShieldCheck },
  { title: "OQC AQL 2.5", description: "订单放行前依据 AQL 2.5 进行出货质量控制。", icon: PackageCheck },
  { title: "验针", description: "包装和出货准备前进行验针检查。", icon: ScanLine },
];

const qcPhotos = [
  {
    title: "纱线 / 材料检验",
    value: "帮助买家在生产前确认材料方向和基础稳定性。",
  },
  {
    title: "原白布检验",
    value: "配合原白布 100% 检验，减少后续染整和生产风险。",
  },
  {
    title: "染色布检验",
    value: "配合染色布 100% 检验，帮助确认颜色和布面状态。",
  },
  {
    title: "成衣检验",
    value: "配合成衣 100% 检验，帮助私标订单保持工艺和细节一致。",
  },
  {
    title: "验针",
    value: "出货前增加验针环节，有助于降低包装和出货风险。",
  },
  {
    title: "出货前 OQC / 包装检查",
    value: "基于 AQL 2.5 的出货检查，帮助买家在订单放行前复核风险。",
  },
];

export default function ChineseQualityPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#211b17] py-16 text-[#f7f1e7] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">检验流程</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              从纱线准备到出货检验的质量控制
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#cfc3b5]">
              质量流程覆盖材料、面料、成衣生产、包装准备和最终订单放行的关键检查节点，用于支持品牌客户和采购团队的出货确认。
            </p>
            <Link href="/zh/factory" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#b9aa9a] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-white/10">
              了解工厂能力
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">关键检查点</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              嵌入生产流程的质量检验节点
            </h2>
            <p className="mt-5 text-base leading-7 text-[#6f655c]">
              检验要求依据确认样品、规格和订单细节执行。买方如有专项测试或包装标准，应在生产前确认。
            </p>
          </MotionReveal>
          <ol className="relative space-y-4 before:absolute before:left-6 before:top-0 before:hidden before:h-full before:w-px before:bg-[#d8ccbe] sm:before:block">
            {checks.map(({ title, description, icon: Icon }, index) => (
              <MotionReveal key={title} delay={index * 0.04}>
                <li className="relative grid gap-4 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] sm:grid-cols-[4rem_1fr]">
                  <div className="relative z-10 flex size-12 items-center justify-center bg-[#211b17] text-[#fffaf3]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                      步骤 {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[#211c18]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#6c6259]">{description}</p>
                  </div>
                </li>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#211b17] py-12 text-[#f7f1e7]">
        <div className="site-container grid gap-px bg-white/10 sm:grid-cols-3">
          {[
            ["100%", "原白布检验"],
            ["100%", "染色布与成衣检验"],
            ["AQL 2.5", "出货质量控制依据"],
          ].map(([value, label], index) => (
            <MotionReveal key={label} delay={index * 0.06}>
              <div className="bg-[#211b17] p-6">
                <p className="text-3xl font-bold text-[#fffaf3]">{value}</p>
                <p className="mt-2 text-sm leading-6 text-[#cfc3b5]">{label}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              质检图片位
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              后续可加入真实检验照片，方便客户理解质检流程
            </h2>
            <p className="mt-5 text-base leading-7 text-[#6f655c]">
              这些位置用于放真实的材料检验、面料检验、成衣检验、验针、包装和 OQC 照片。不要使用无法核实的库存图或证书式夸张表达。
            </p>
          </MotionReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {qcPhotos.map((photo, index) => (
              <MotionReveal key={photo.title} delay={index * 0.04}>
                <article
                  className="relative min-h-72 overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)]"
                  role="img"
                  aria-label={`${photo.title}图片占位`}
                >
                  <div className="absolute inset-4 border border-[#c4b5a5]" aria-hidden="true" />
                  <div className="absolute right-5 top-5 grid grid-cols-3 gap-1 opacity-40" aria-hidden="true">
                    {Array.from({ length: 9 }).map((_, dotIndex) => (
                      <span key={dotIndex} className="size-2 border border-[#6f6256]" />
                    ))}
                  </div>
                  <Images className="relative z-10 size-5 text-[#302720]" aria-hidden="true" />
                  <div className="relative z-10 mt-24">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">
                      质检图片位 {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold text-[#211c18]">{photo.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#6c6259]">{photo.value}</p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
