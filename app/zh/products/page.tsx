import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "无缝内裤与运动服饰产品",
  description:
    "查看 Diyuan Apparel 的无缝内裤、女士内裤、无缝运动服饰、运动文胸和瑜伽服 OEM/ODM 产品范围。",
  alternates: {
    canonical: "/zh/products",
    languages: { en: "/products", "zh-CN": "/zh/products" },
  },
};

const products = [
  { id: "seamless-underwear", name: "无缝内裤", description: "适用于日常舒适、无痕和自有品牌系列的无缝内裤生产。", customization: "纱线、面料成分、颜色、尺码、腰带、Logo、标签和包装", customers: "内衣品牌、进口商、批发商和零售项目" },
  { id: "womens-panties", name: "女士内裤", description: "支持不同腰型、包覆度、针织结构和市场定位的女士无缝内裤开发。", customization: "款式、针织结构、颜色、尺码、Logo、洗水标和品牌包装", customers: "女士内衣品牌、零售商和经销商" },
  { id: "seamless-activewear", name: "无缝运动服饰", description: "包括运动上衣、紧身裤和短裤等训练与运动系列产品。", customization: "针织分区、面料配比、颜色、尺码、Logo、标签和系列包装", customers: "运动服饰品牌、采购商和产品开发团队" },
  { id: "sports-bra", name: "运动文胸", description: "面向健身、瑜伽和配套运动系列的无缝运动文胸开发。", customization: "支撑结构、肩带、胸垫、颜色、尺码、热转印 Logo、洗水标和包装", customers: "健身品牌、瑜伽品牌、运动零售商和批发商" },
  { id: "yoga-wear", name: "瑜伽服", description: "支持瑜伽文胸、紧身裤、短裤和上衣的单款或套装生产。", customization: "面料手感、针织纹理、颜色、尺码、Logo、标签和品牌包装", customers: "瑜伽服品牌、工作室品牌、零售商和采购团队" },
];

export default function ChineseProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="产品范围"
        title="面向自有品牌项目的无缝服饰生产"
        description="Diyuan Apparel 为品牌、批发商和采购团队提供无缝内裤与运动服饰的产品开发和大货生产支持。"
        primaryHref="/zh/contact"
        primaryLabel="发送询盘"
        secondaryHref="/zh/oem-odm"
        secondaryLabel="获取 OEM/ODM 支持"
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="site-container space-y-8">
          {products.map((product, index) => (
            <article id={product.id} key={product.id} className="scroll-mt-6 border-t border-slate-300 pt-8">
              <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14">
                <div className="flex aspect-[4/3] items-end bg-slate-100 p-5 text-xs font-semibold text-slate-500" role="img" aria-label={`${product.name}图片占位`}>
                  0{index + 1} / 产品图片占位
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">{product.name}</h2>
                  <p className="mt-4 text-base leading-7 text-slate-600">{product.description}</p>
                  <dl className="mt-6 grid gap-5 border-y border-slate-200 py-5 sm:grid-cols-2">
                    <div><dt className="text-xs font-semibold text-slate-500">可定制项目</dt><dd className="mt-2 text-sm leading-6 text-slate-700">{product.customization}</dd></div>
                    <div><dt className="text-xs font-semibold text-slate-500">适合客户</dt><dd className="mt-2 text-sm leading-6 text-slate-700">{product.customers}</dd></div>
                  </dl>
                  <Link href="/zh/contact" className="mt-6 inline-flex min-h-11 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white">发送询盘</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <PageCTA eyebrow="项目沟通" title="与我们讨论您的产品需求" description="请提供参考款式、规格、预计数量和定制要求，以便进行初步生产评估。" buttonHref="/zh/contact" buttonLabel="发送询盘" />
    </>
  );
}
