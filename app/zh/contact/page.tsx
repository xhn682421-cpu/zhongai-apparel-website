import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Building2, Mail, MapPin, MessageSquareText } from "lucide-react";
import { ZhInquiryForm } from "@/components/zh/ZhInquiryForm";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { activeSocialLinks } from "@/data/socialLinks";

export const metadata: Metadata = {
  title: "联系钟爱服饰 Zhongai Apparel 并发送询盘",
  description:
    "联系钟爱服饰 Zhongai Apparel，沟通无缝内裤、运动服饰、自有品牌和 OEM/ODM 制造需求。",
  alternates: {
    canonical: "/zh/contact",
    languages: { en: "/contact", "zh-CN": "/zh/contact" },
  },
};

const companyDetails: Array<{
  label: string;
  value: string;
  icon: LucideIcon;
}> = [
  { label: "品牌名称", value: "钟爱服饰 Zhongai Apparel", icon: Building2 },
  { label: "公司主体", value: "Yiwu Zhongai Apparel Co., Ltd.", icon: Building2 },
  { label: "所在地", value: "中国浙江省义乌市", icon: MapPin },
];

export default function ChineseContactPage() {
  return (
    <section className="bg-[#f5efe5] py-16 text-[#211c18] sm:py-20">
      <div className="site-container grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
        <div>
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">联系钟爱服饰 Zhongai Apparel</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] sm:text-5xl">
              发送您的无缝服饰项目询盘
            </h1>
            <p className="mt-6 text-base leading-7 text-[#6f655c]">
              请说明产品类型、目标市场、预计数量和定制要求，我们将协助评估 OEM/ODM 开发、打样、生产和出货质检需求。
            </p>
          </MotionReveal>

          <div className="mt-10 grid gap-4">
            {companyDetails.map(({ label, value, icon: Icon }, index) => (
              <MotionReveal key={label} delay={index * 0.05}>
                <div className="border border-[#d8ccbe] bg-[#fffaf3] p-5 shadow-[0_12px_30px_rgba(54,43,34,0.05)]">
                  <div className="flex items-start gap-4">
                    <Icon className="mt-1 size-5 shrink-0 text-[#302720]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9a8a79]">{label}</p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-[#211c18]">{value}</p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={0.16} className="mt-10 bg-[#211b17] p-6 text-[#f7f1e7]">
            <div className="flex items-center gap-3">
              <MessageSquareText className="size-5 text-[#c8b49f]" aria-hidden="true" />
              <h2 className="text-xl font-bold">直接联系</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#cfc3b5]">
              正式邮箱、WhatsApp 和社媒主页确认后将更新到网站。
            </p>
            {activeSocialLinks.length > 0 ? (
              <ul className="mt-5 divide-y divide-white/10">
                {activeSocialLinks.map((item) => (
                  <li key={item.id} className="py-4">
                    <a
                      href={item.href}
                      className="group flex items-center justify-between gap-4 text-sm font-semibold text-[#fffaf3]"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <span>
                        <span className="block text-[11px] uppercase tracking-[0.12em] text-[#b9aa9a]">{item.label}</span>
                        <span className="mt-1 block break-all">{item.displayValue}</span>
                      </span>
                      {item.id === "email" ? (
                        <Mail className="size-4 shrink-0 text-[#c8b49f]" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="size-4 shrink-0 text-[#c8b49f] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </MotionReveal>
        </div>

        <MotionReveal delay={0.08}>
          <div className="border border-[#d8ccbe] bg-[#fffaf3] p-6 shadow-[0_18px_45px_rgba(54,43,34,0.08)] sm:p-8">
            <div className="border-b border-[#ddd2c6] pb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#786b5e]">项目资料</p>
              <h2 className="mt-3 text-2xl font-bold text-[#211c18]">填写您的产品需求</h2>
              <p className="mt-3 text-sm leading-6 text-[#6f655c]">
                请尽量提供完整信息，带 * 的字段为必填项。当前表单用于询盘信息预览，正式上线前需接入邮箱或 CRM 后才能真实发送。
              </p>
            </div>
            <div className="mt-8">
              <ZhInquiryForm />
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
