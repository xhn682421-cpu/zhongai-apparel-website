import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Beaker,
  CheckCircle2,
  Cpu,
  Factory,
  HeartPulse,
  Images,
  PackageCheck,
  Palette,
  Ruler,
  ScanLine,
  Settings2,
  ShieldCheck,
  Shirt,
  Spool,
  SwatchBook,
  Tags,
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

const products: Array<{
  name: string;
  description: string;
  styles: string;
  customers: string;
  customization: string;
  href: string;
  icon: LucideIcon;
}> = [
  {
    name: "无缝内裤",
    description: "适合自有品牌、批发和采购项目的舒适无痕内裤。",
    styles: "无痕内裤、三角裤、中高腰、贴合边、柔软腰头款。",
    customers: "适合内衣品牌、进口商、批发商和零售项目。",
    customization: "面料、颜色、腰头、Logo、洗标和包装。",
    href: "/zh/products#seamless-underwear",
    icon: ScanLine,
  },
  {
    name: "瑜伽服",
    description: "支持瑜伽文胸、紧身裤、短裤和上衣作为单款或套装开发。",
    styles: "瑜伽文胸、紧身裤、短裤、背心、长袖和套装。",
    customers: "适合瑜伽服品牌、工作室品牌、采购团队和零售项目。",
    customization: "面料手感、针织纹理、配色、尺码、Logo 和包装。",
    href: "/zh/products#yoga-wear",
    icon: Activity,
  },
  {
    name: "运动文胸",
    description: "可根据支撑结构、胸垫、肩带和品牌要求开发无缝运动文胸。",
    styles: "轻中支撑、可拆胸垫、工字背、长款下摆和细肩带款。",
    customers: "适合运动品牌、瑜伽品牌、健身品牌和批发客户。",
    customization: "支撑结构、胸垫、肩带、颜色、Logo、洗标和包装。",
    href: "/zh/products#sports-bra",
    icon: HeartPulse,
  },
  {
    name: "无缝运动服饰",
    description: "覆盖运动上衣、紧身裤、短裤和套装等无缝针织产品。",
    styles: "训练上衣、紧身裤、骑行短裤、无缝套装和针织上衣。",
    customers: "适合运动服饰品牌、产品开发团队、进口商和批发客户。",
    customization: "针织结构、颜色、尺码级差、Logo、标签和包装。",
    href: "/zh/products#seamless-activewear",
    icon: Shirt,
  },
];

const factoryPhotos = [
  {
    title: "工厂外观/入口",
    description: "用于建立义乌工厂真实存在感，适合作为工厂首页主视觉补充。",
  },
  {
    title: "无缝针织车间",
    description: "用于展示 70 台数字圆形无缝针织机和主要生产环境。",
  },
  {
    title: "裁剪缝制区",
    description: "用于展示裁剪、缝制、整理和成衣加工支持。",
  },
  {
    title: "热转印 Logo / 洗标区",
    description: "用于展示私标 Logo、洗标、吊牌和包装细节。",
  },
  {
    title: "验针 / 质检区",
    description: "用于展示出货前检验、验针和包装前复核流程。",
  },
  {
    title: "内裤与运动服饰展示室",
    description: "用于展示内裤、运动文胸、瑜伽服和运动服饰样品。",
  },
];

const customizationOptions: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  { title: "面料定制", description: "根据产品用途评估纱线、成分、手感、弹性和针织结构。", icon: SwatchBook },
  { title: "颜色定制", description: "根据订单需求确认颜色方向、色卡和配色方案。", icon: Palette },
  { title: "尺码开发", description: "围绕目标市场评估尺码范围、关键尺寸和级差。", icon: Ruler },
  { title: "Logo 与洗标", description: "支持热转印 Logo、洗标和已确认的品牌细节。", icon: Tags },
  { title: "包装定制", description: "配合胶袋、吊牌、尺码标识和私标包装要求。", icon: PackageCheck },
  { title: "样衣开发", description: "根据参考款、规格表、图片或产品想法进行打样。", icon: Beaker },
];

const qualityChecks = [
  {
    title: "纱线检验",
    description: "无缝针织前核对纱线和材料信息。",
    icon: Spool,
  },
  {
    title: "原白布检验",
    description: "原白布 100% 检验后再进入染整协调。",
    icon: CheckCircle2,
  },
  {
    title: "染色布检验",
    description: "染色布 100% 检验后再进入成衣生产环节。",
    icon: CheckCircle2,
  },
  {
    title: "成衣检验",
    description: "成衣 100% 检验，核对工艺和订单确认细节。",
    icon: ShieldCheck,
  },
  {
    title: "AQL 2.5 出货质检",
    description: "出货前按 OQC AQL 2.5 做质量放行检查。",
    icon: PackageCheck,
  },
  {
    title: "验针",
    description: "包装和出货准备前进行验针检查。",
    icon: ScanLine,
  },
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
            {products.map(({ name, description, styles, customers, customization, href, icon: Icon }, index) => (
              <MotionReveal key={name} delay={index * 0.05}>
                <article className="group flex min-h-[37rem] flex-col overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] shadow-[0_12px_30px_rgba(54,43,34,0.05)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(54,43,34,0.09)]">
                  <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#e6dbce] p-5" role="img" aria-label={`${name}图片占位`}>
                    <div className="absolute inset-3 border border-[#c4b5a5]" aria-hidden="true" />
                    <div className="absolute bottom-4 left-4 right-4 h-12 bg-[#d8cbbb]/70" aria-hidden="true" />
                    <span className="relative text-xs font-semibold text-[#77695d]">
                      产品 / {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon className="relative size-10 text-[#302720]" strokeWidth={1.5} aria-hidden="true" />
                    <span className="relative max-w-[12rem] text-xs font-semibold leading-5 text-[#5f5349]">
                      后续替换为产品平铺图或展示室样品图
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-semibold text-[#211c18]">{name}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#6c6259]">{description}</p>
                    <div className="mt-5 space-y-4 border-t border-[#ddd2c6] pt-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">常见款式</p>
                        <p className="mt-1 text-xs leading-5 text-[#776b60]">{styles}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">适合客户</p>
                        <p className="mt-1 text-xs leading-5 text-[#776b60]">{customers}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">可定制项</p>
                        <p className="mt-1 text-xs leading-5 text-[#776b60]">{customization}</p>
                      </div>
                    </div>
                    <p className="mt-5 border-t border-[#ddd2c6] pt-4 text-xs leading-5 text-[#7b7066]">
                      MOQ 按产品类型、颜色、尺码范围和定制要求评估。
                    </p>
                    <Link href={href} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#302720]">
                      查看详情
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </div>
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
            {factoryPhotos.map((item, index) => (
              <MotionReveal key={item.title} delay={index * 0.04}>
                <div className="border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-xs font-semibold text-[#b9aa9a]">照片位 {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-semibold text-[#fffaf3]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#cfc3b5]">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ede4d8] py-20 sm:py-28" aria-labelledby="zh-oem-title">
        <div className="site-container">
          <MotionReveal className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">OEM/ODM 定制服务</p>
              <h2 id="zh-oem-title" className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
                适合自有品牌项目的实用开发路径
              </h2>
              <p className="mt-5 text-base leading-7 text-[#6f655c]">
                定制内容会围绕产品类型、目标市场、面料方向、品牌细节和订单要求来评估，再进入打样与大货沟通。
              </p>
            </div>
            <p className="border-l-2 border-[#55483d] pl-5 text-sm leading-7 text-[#6d6156]">
              可以先发送参考款、技术包、图片或产品想法，我们会根据结构和定制要求判断下一步开发方式。
            </p>
          </MotionReveal>

          <div className="mt-12 grid gap-px overflow-hidden border border-[#cfc1b2] bg-[#cfc1b2] sm:grid-cols-2 lg:grid-cols-3">
            {customizationOptions.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={item.title} delay={index * 0.05}>
                  <article className="h-full bg-[#f8f2e9] p-6 transition-colors hover:bg-[#fffaf2]">
                    <div className="flex items-center justify-between">
                      <Icon className="size-5 text-[#493c32]" strokeWidth={1.7} aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#9a8a79]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-8 text-lg font-semibold text-[#211c18]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#6e6359]">{item.description}</p>
                  </article>
                </MotionReveal>
              );
            })}
          </div>

          <MotionReveal className="mt-10 border-y border-[#bfae9d] py-6">
            <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {["询盘", "参考款", "打样", "确认", "大货生产", "出货"].map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-sm font-semibold text-[#3b312a]">
                  <span className="flex size-7 shrink-0 items-center justify-center bg-[#2a221d] text-xs text-[#fffaf1]">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#fbf7f0] py-20 sm:py-28" aria-labelledby="zh-quality-title">
        <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <MotionReveal className="lg:sticky lg:top-8 lg:self-start">
            <div className="mb-7 flex size-12 items-center justify-center bg-[#2a221d] text-[#fffaf1]">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">质量控制重点</p>
            <h2 id="zh-quality-title" className="mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl">
              把检验嵌入生产流程
            </h2>
            <p className="mt-5 text-base leading-7 text-[#6f655c]">
              质检覆盖纱线、面料、成衣、出货检验和验针节点，帮助订单在生产和出货前有更清晰的复核依据。
            </p>
            <Link href="/zh/quality-control" className="mt-7 inline-flex items-center gap-2 border-b border-[#3a3029] pb-1 text-sm font-semibold text-[#3a3029]">
              查看质量控制
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MotionReveal>

          <div className="relative border-l border-[#bcae9e] pl-7 sm:pl-10">
            {qualityChecks.map((check, index) => {
              const Icon = check.icon;
              return (
                <MotionReveal key={check.title} delay={index * 0.04}>
                  <article className="relative border-b border-[#ddd2c6] py-6 first:pt-0">
                    <span className="absolute -left-[2.25rem] top-6 flex size-5 items-center justify-center bg-[#302720] text-[10px] font-semibold text-[#fffaf1] sm:-left-[3.1rem]">
                      {index + 1}
                    </span>
                    <div className="grid gap-2 sm:grid-cols-[0.72fr_1.28fr] sm:gap-8">
                      <div className="flex items-start gap-3">
                        <Icon className="mt-0.5 size-5 shrink-0 text-[#493c32]" aria-hidden="true" />
                        <h3 className="text-base font-semibold text-[#211c18]">{check.title}</h3>
                      </div>
                      <p className="text-sm leading-6 text-[#6e645b]">{check.description}</p>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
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
