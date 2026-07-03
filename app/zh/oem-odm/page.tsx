import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "无缝服饰 OEM/ODM 定制服务",
  description:
    "Diyuan Apparel 提供面料、颜色、尺码、Logo、标签、包装、样品开发和大货生产等无缝服饰 OEM/ODM 支持。",
  alternates: {
    canonical: "/zh/oem-odm",
    languages: { en: "/oem-odm", "zh-CN": "/zh/oem-odm" },
  },
};

const services = [
  ["面料与纱线", "根据产品用途评估面料成分、纱线方向、手感和弹性。"],
  ["颜色与尺码", "确认颜色方向、尺码范围、关键尺寸和目标市场要求。"],
  ["Logo 与标签", "支持热转印 Logo、洗水标、品牌标签和其他已确认的品牌细节。"],
  ["包装", "配合胶袋、吊牌、尺码标识和自有品牌包装要求。"],
  ["样品开发", "根据参考样、规格表、图稿或产品概念进行样品开发和评估。"],
  ["大货生产", "按确认规格协调备料、无缝针织、成衣加工、检验和包装。"],
];
const workflow = ["询盘与需求评估", "参考款或技术资料", "材料与定制确认", "样品开发与确认", "大货生产", "质量检验", "包装与出货"];

export default function ChineseOemPage() {
  return (
    <>
      <PageHero eyebrow="自有品牌制造" title="从产品想法到大货出运的 OEM/ODM 支持" description="为品牌客户提供产品评估、样品开发、灵活定制、大货生产、质量检验和包装协调。" primaryHref="/zh/contact" primaryLabel="发送询盘" secondaryHref="/zh/products" secondaryLabel="查看产品" />
      <section className="bg-white py-16 sm:py-20">
        <div className="site-container">
          <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">自有品牌项目的灵活定制支持</h2>
          <div className="mt-10 grid border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([title, description]) => (
              <article key={title} className="border-b border-slate-300 py-7 sm:px-6">
                <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div><h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">从询盘到出货</h2><p className="mt-5 text-base leading-7 text-slate-600">每个项目会根据产品复杂度、材料、数量、定制要求和生产安排进行评估。</p></div>
          <ol className="border-t border-slate-300">
            {workflow.map((step, index) => <li key={step} className="grid gap-2 border-b border-slate-300 py-5 sm:grid-cols-[5rem_1fr]"><span className="text-xs text-slate-500">步骤 {String(index + 1).padStart(2, "0")}</span><span className="font-semibold text-slate-950">{step}</span></li>)}
          </ol>
        </div>
      </section>
      <PageCTA eyebrow="项目沟通" title="开始 OEM/ODM 开发沟通" description="请发送产品参考、目标市场、预计数量和定制要求，以便评估下一步开发安排。" buttonHref="/zh/contact" buttonLabel="获取 OEM/ODM 支持" />
    </>
  );
}
