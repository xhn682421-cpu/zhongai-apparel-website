import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Factory,
  HeartPulse,
  Images,
  ScanLine,
  Settings2,
  ShieldCheck,
  Shirt,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "义乌无缝内裤与运动服饰制造商",
  description:
    "钟爱服饰 Zhongai Apparel 是一家位于义乌的无缝内裤与运动服饰 OEM/ODM 工厂。",
  alternates: {
    canonical: "/zh",
    languages: { en: "/", "zh-CN": "/zh" },
  },
};

const stats: Array<{ value: string; label: string; icon: LucideIcon }> = [
  { value: "70", label: "台数字圆形无缝针织机", icon: Cpu },
  { value: "AQL 2.5", label: "出货质量控制", icon: ShieldCheck },
  { value: "OEM/ODM", label: "自有品牌定制支持", icon: Settings2 },
  { value: "无缝品类", label: "内裤、瑜伽服、运动文胸、运动服饰", icon: Shirt },
];

const products: Array<{ name: string; description: string; icon: LucideIcon }> = [
  { name: "无缝内裤", description: "适合自有品牌、批发和采购项目的舒适无痕内裤。", icon: ScanLine },
  { name: "瑜伽服", description: "支持瑜伽文胸、紧身裤、短裤和上衣开发。", icon: Activity },
  { name: "运动文胸", description: "可根据支撑结构、胸垫和 Logo 要求开发。", icon: HeartPulse },
  { name: "无缝运动服饰", description: "覆盖运动上衣、套装和训练类无缝针织产品。", icon: Shirt },
];

export default function ChineseHomePage() {
  return (
    <>
      <section className="overflow-hidden bg-[#f5efe5] text-[#211c18]">
        <div className="site-container grid gap-9 py-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:gap-12 lg:py-14">
          <MotionReveal>
            <div className="inline-flex items-center gap-2 border border-[#c9baaa] bg-[#fffaf1] px-3 py-2 text-xs font-semibold uppercase text-[#66584c]">
              <Factory className="size-4" aria-hidden="true" />
              钟爱服饰 Zhongai Apparel · 义乌无缝 OEM/ODM 工厂
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.08] text-[#1c1815] sm:text-5xl">
              义乌无缝内裤与运动服饰 OEM/ODM 制造商
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#665d55] sm:text-lg sm:leading-8">
              钟爱服饰 Zhongai Apparel 是一家位于义乌的无缝内裤与运动服饰 OEM/ODM 工厂，以 70 台数字圆形无缝针织机为基础，为品牌客户和采购团队提供打样开发、定制和大货生产支持。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["70 台数字圆形无缝针织机", "OEM/ODM 定制", "AQL 2.5 出货质检", "无缝内裤 / 瑜伽服 / 运动文胸 / 运动服饰"].map((item) => (
                <span key={item} className="border border-[#d4c7b9] bg-[#fffaf3] px-3 py-1.5 text-xs font-semibold text-[#5f5349]">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/zh/contact" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-[#3b3029]">
                发送询盘
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/zh/products" className="inline-flex min-h-12 items-center justify-center border border-[#a99887] px-6 text-sm font-semibold text-[#2a231e] transition-colors hover:bg-[#e8ddcf]">
                查看产品分类
              </Link>
            </div>
            <p className="mt-5 max-w-xl border-l-2 border-[#2c241f] pl-4 text-sm font-medium leading-6 text-[#675a4e]">
              请发送参考款、目标数量、面料方向、尺码范围和 Logo/包装需求，我们会根据产品和定制要求评估打样与大货方案。
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08} className="relative min-h-[520px] sm:min-h-[520px] lg:min-h-[560px]">
            <div className="absolute left-0 top-0 h-[66%] w-full border border-[#bcae9f] bg-[#d8cbbb] p-4 shadow-[0_24px_55px_rgba(52,42,34,0.14)] sm:w-[77%]">
              <div className="flex h-full flex-col justify-between border border-[#aa9a89] bg-[linear-gradient(135deg,rgba(255,250,243,0.22),rgba(52,42,34,0.1))] p-5">
                <div className="flex items-start justify-between gap-4">
                  <Factory className="size-7 text-[#4f4238]" aria-hidden="true" />
                  <span className="max-w-[9.5rem] border border-[#b4a493] bg-[#f5efe5]/80 px-3 py-2 text-right text-[11px] font-semibold uppercase leading-4 text-[#625548]">
                    后续替换真实工厂照片
                  </span>
                </div>
                <div>
                  <p className="text-2xl font-semibold">工厂外观/入口</p>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#716357]">
                    用于展示真实工厂入口、车间环境或整体样貌。
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-[18%] right-0 h-[34%] w-[58%] border border-[#4a3c32] bg-[#27201b] p-4 text-[#f8f1e8] shadow-[0_18px_40px_rgba(31,24,19,0.22)] sm:top-[12%] sm:h-[36%] sm:w-[42%]">
              <div className="flex h-full flex-col justify-between border border-white/15 p-4">
                <Cpu className="size-5 text-[#c8b49f]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">无缝针织车间</p>
                  <p className="mt-2 text-xs leading-5 text-[#cfc1b4]">70 台数字圆形无缝针织机</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-[6%] h-[30%] w-[62%] border border-[#b7a795] bg-[#eee4d7] p-4 shadow-[0_18px_40px_rgba(52,42,34,0.12)] sm:left-auto sm:right-[7%] sm:h-[34%] sm:w-[54%]">
              <div className="flex h-full flex-col justify-between border border-[#c7b8a8] p-4">
                <Images className="size-5 text-[#594b40]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">内裤与运动服饰展示室</p>
                  <p className="mt-2 text-xs leading-5 text-[#74675b]">女士内裤、运动文胸、瑜伽服和运动服饰样品照片位</p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>

        <div className="bg-[#211b17] text-[#f8f1e8]">
          <div className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label, icon: Icon }, index) => (
              <MotionReveal key={label} delay={index * 0.06} distance={12} className="border-b border-white/10 py-6 sm:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <div className="flex items-start gap-4">
                  <Icon className="mt-1 size-5 shrink-0 text-[#bca58f]" aria-hidden="true" />
                  <div>
                    <p className="text-xl font-semibold">{value}</p>
                    <p className="mt-1 text-xs leading-5 text-[#c8bbb0]">{label}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">产品方向</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              面向品牌项目的无缝服饰品类
            </h2>
          </MotionReveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(({ name, description, icon: Icon }, index) => (
              <MotionReveal key={name} delay={index * 0.05}>
                <article className="group min-h-64 border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(54,43,34,0.09)]">
                  <div className="flex items-center justify-between">
                    <Icon className="size-6 text-[#302720]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#9a8a79]">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-[#211c18]">{name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6c6259]">{description}</p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211b17] py-16 text-[#f7f1e7] sm:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9aa9a]">工厂能力</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              从无缝针织、打样开发到质检出货
            </h2>
            <p className="mt-5 text-base leading-7 text-[#cfc3b5]">
              生产流程覆盖无缝针织、裁剪缝制、Logo 和洗标支持、整理检验与包装准备，适合自有品牌和批发订单沟通。
            </p>
          </MotionReveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "工厂外观/入口",
              "无缝针织车间",
              "裁剪缝制区",
              "热转印 Logo / 洗标区",
              "验针 / 质检区",
              "内裤与运动服饰展示室",
            ].map((item, index) => (
              <MotionReveal key={item} delay={index * 0.04}>
                <div className="border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-xs font-semibold text-[#b9aa9a]">照片位 {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-semibold text-[#fffaf3]">{item}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#cfc3b5]">
                    后续替换为真实工厂、生产、质检或展示室照片。
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-14 sm:py-16">
        <div className="site-container flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <MotionReveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">项目沟通</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#211c18]">
              开始您的无缝服饰 OEM/ODM 项目
            </h2>
            <p className="mt-4 text-base leading-7 text-[#6f655c]">
              请提供产品参考、目标市场、预计数量和定制需求，我们将协助评估打样、材料确认、大货生产与 AQL 2.5 出货质检安排。
            </p>
          </MotionReveal>
          <Link href="/zh/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-[#3b3029]">
            发送询盘
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
