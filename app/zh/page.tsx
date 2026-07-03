import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "义乌无缝内裤与运动服饰制造商",
  description:
    "Diyuan Apparel（义乌市钟爱服饰有限公司）拥有 70 台数字圆形无缝针织机，为品牌客户提供无缝内裤、运动服饰和 OEM/ODM 定制支持。",
  alternates: {
    canonical: "/zh",
    languages: { en: "/", "zh-CN": "/zh" },
  },
};

const products = ["无缝内裤", "女士内裤", "无缝运动服饰", "运动文胸", "瑜伽服"];
const capabilities = [
  "70 台数字圆形无缝针织机",
  "裁剪与缝制车间",
  "热转印 Logo 与洗水标支持",
  "实验室和水洗设备",
  "成衣整理与验针",
  "女士内裤和运动服饰展示室",
];

export default function ChineseHomePage() {
  return (
    <>
      <section className="bg-white">
        <div className="site-container grid gap-12 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <p className="text-sm font-semibold text-slate-600">义乌无缝服饰 OEM/ODM 制造商</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
              Diyuan Apparel 无缝内裤与运动服饰生产
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              义乌市钟爱服饰有限公司配备 70 台数字圆形无缝针织机，为品牌、采购团队和批发客户提供产品开发、定制与大货生产支持。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/zh/contact" className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white">发送询盘</Link>
              <Link href="/zh/products" className="inline-flex min-h-12 items-center justify-center border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-950">查看产品</Link>
            </div>
          </div>
          <div className="flex min-h-80 items-end border border-slate-300 bg-slate-100 p-5 text-sm text-slate-500 sm:min-h-105" role="img" aria-label="无缝针织车间图片占位">
            70 台数字圆形无缝针织机车间图片占位
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="site-container">
          <p className="text-sm font-semibold text-slate-600">主要产品</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">面向品牌与批发项目的无缝服饰品类</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {products.map((product, index) => (
              <div key={product} className="border border-slate-200 bg-white p-5">
                <p className="text-xs text-slate-500">0{index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-950">{product}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold text-slate-600">工厂能力</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">从无缝针织到成衣整理</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">生产流程覆盖无缝针织、裁剪、缝制、品牌标识、检验与包装准备，染色和后整理由合格生产伙伴配合。</p>
          </div>
          <div className="grid border-t border-slate-300 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div key={item} className="border-b border-slate-300 py-6 sm:px-6">
                <h3 className="text-base font-semibold text-slate-950">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-900 py-12 text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-400">质量控制</p>
            <h2 className="mt-3 text-3xl font-bold">关键生产节点检验</h2>
          </div>
          <p className="text-base leading-8 text-slate-300">
            包括纱线检验、原白布 100% 检验、染色布 100% 检验、成衣 100% 检验、OQC AQL 2.5 和验针。
          </p>
        </div>
      </section>

      <section className="bg-slate-100 py-14 sm:py-16">
        <div className="site-container flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-slate-950">开始您的无缝服饰项目</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">请提供产品参考、目标市场、预计数量和定制需求，我们将协助评估 OEM/ODM 开发与生产方案。</p>
          </div>
          <Link href="/zh/contact" className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white">发送询盘</Link>
        </div>
      </section>
    </>
  );
}
