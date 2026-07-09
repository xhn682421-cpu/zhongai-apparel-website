import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  HeartPulse,
  ScanLine,
  Shirt,
  StretchHorizontal,
} from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "无缝内裤与运动服饰产品",
  description:
    "查看钟爱服饰 Zhongai Apparel 的无缝女士内裤、无缝运动文胸、无缝瑜伽服、无缝运动上衣和运动服饰套装 OEM/ODM 产品范围。",
  alternates: {
    canonical: "/zh/products",
    languages: { en: "/products", "zh-CN": "/zh/products" },
  },
};

const products = [
  {
    id: "seamless-underwear",
    name: "无缝内衣 / Seamless Underwear",
    description: "适合做无痕、日常舒适和自有品牌基础款的无缝内衣项目。",
    application: "日常内衣、无痕内衣系列、基础零售款和舒适型内衣产品线。",
    customization: "面料成分、颜色、腰头、尺码、Logo、洗标和品牌包装。",
    customers: "适合内衣品牌、进口商、批发商、零售项目和采购团队。",
    photoLabel: "后续可替换为产品平铺图 / 展示室样品图。",
    icon: ScanLine,
  },
  {
    id: "womens-panties",
    name: "女士无缝内裤 / Women’s Panties",
    description: "可根据不同腰型、包覆度、纹理和市场定位开发女士无缝内裤。",
    application: "女士内裤自有品牌、批发基础款、零售系列和跨境采购项目。",
    customization: "腰型、包覆度、针织结构、颜色、尺码、Logo、洗标和包装方式。",
    customers: "适合内衣品牌、商超零售、批发客户和私标订单。",
    photoLabel: "后续可替换为内裤平铺图 / 内衣展示室样品图。",
    icon: Shirt,
  },
  {
    id: "sports-bra",
    name: "运动文胸 / Sports Bras",
    description: "面向健身、瑜伽和运动套装项目的无缝运动文胸打样与生产。",
    application: "健身系列、瑜伽系列、运动零售小系列和运动套装搭配。",
    customization: "支撑结构、胸垫、肩带、颜色、尺码、热封 Logo 和洗标。",
    customers: "适合运动品牌、瑜伽品牌、健身品牌和批发客户。",
    photoLabel: "后续可替换为运动文胸样品图 / 展示室陈列图。",
    icon: HeartPulse,
  },
  {
    id: "yoga-wear",
    name: "瑜伽服 / Yoga Wear",
    description: "支持瑜伽文胸、紧身裤、短裤和上衣作为单款或套装开发。",
    application: "瑜伽服系列、工作室零售线、训练服项目和季节性运动系列。",
    customization: "面料手感、针织纹理、颜色组合、尺码范围、Logo 和包装。",
    customers: "适合瑜伽服品牌、工作室品牌、采购团队和零售项目。",
    photoLabel: "后续可替换为瑜伽套装样品图 / 模特参考图。",
    icon: Activity,
  },
  {
    id: "seamless-activewear",
    name: "无缝运动套装 / Seamless Activewear Sets",
    description: "可围绕目标市场开发文胸、上衣、短裤、紧身裤等组合套装。",
    application: "运动套装、批发运动系列、自有品牌系列和新品开发项目。",
    customization: "系列配色、面料组合、尺码搭配、Logo、吊牌和整套包装。",
    customers: "适合自有品牌、批发项目、运动零售商和采购团队。",
    photoLabel: "后续可替换为运动套装样品图 / 系列陈列图。",
    icon: StretchHorizontal,
  },
  {
    id: "seamless-knit-tops",
    name: "无缝针织上衣 / Seamless Knit Tops",
    description: "适合训练、瑜伽和日常运动系列的无缝针织上衣产品开发。",
    application: "训练上衣、无缝背心、短袖、长袖、运动基础款和打样开发。",
    customization: "针织结构、版型、颜色、尺码、品牌标识、标签和包装。",
    customers: "适合运动服饰品牌、内衣品牌、产品开发团队和进口商。",
    photoLabel: "后续可替换为无缝针织上衣样品图 / 展示室照片。",
    icon: Shirt,
  },
];

export default function ChineseProductsPage() {
  return (
    <>
      <section className="overflow-hidden bg-[#f5efe5] py-16 text-[#211c18] sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">
              产品范围
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              面向自有品牌项目的无缝服饰产品分类
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="text-base leading-7 text-[#6f655c]">
              钟爱服饰 Zhongai Apparel 是一家位于义乌的无缝内裤与运动服饰 OEM/ODM 工厂，为品牌、批发商和采购团队提供产品开发与大货生产支持。
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/zh/contact" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#211b17] px-6 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-[#3b3029]">
                发送询盘
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/zh/oem-odm" className="inline-flex min-h-12 items-center justify-center border border-[#a99887] px-6 text-sm font-semibold text-[#2a231e] transition-colors hover:bg-[#e8ddcf]">
                获取 OEM/ODM 方案
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="site-container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <MotionReveal key={product.id} delay={index * 0.05}>
                  <article id={product.id} className="group flex min-h-[31rem] scroll-mt-28 flex-col overflow-hidden border border-[#d8ccbe] bg-[#fffaf3] shadow-[0_12px_30px_rgba(54,43,34,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(54,43,34,0.1)]">
                    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#e6dbce] p-5" role="img" aria-label={`${product.name}图片占位`}>
                      <div className="absolute inset-3 border border-[#c4b5a5]" aria-hidden="true" />
                      <div className="absolute bottom-4 left-4 right-4 h-14 bg-[#d8cbbb]/70" aria-hidden="true" />
                      <span className="relative text-xs font-semibold text-[#77695d]">
                        产品 / {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="relative size-10 text-[#302720]" strokeWidth={1.5} aria-hidden="true" />
                      <span className="relative max-w-[13rem] text-xs font-semibold leading-5 text-[#5f5349]">
                        {product.photoLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-xl font-semibold text-[#211c18]">{product.name}</h2>
                      <p className="mt-3 text-sm leading-6 text-[#6c6259]">{product.description}</p>
                      <div className="mt-5 space-y-4 border-t border-[#ddd2c6] pt-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">应用场景</p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">{product.application}</p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">目标客户类型</p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">{product.customers}</p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">可定制细节</p>
                          <p className="mt-1 text-xs leading-5 text-[#776b60]">{product.customization}</p>
                        </div>
                      </div>
                      <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-semibold text-[#302720]">
                        <Link href={`/zh/contact?product=${encodeURIComponent(product.name)}`} className="inline-flex items-center gap-2">
                          发送询盘
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </Link>
                        <Link href={`#${product.id}`} className="text-[#75685d]">查看详情</Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
