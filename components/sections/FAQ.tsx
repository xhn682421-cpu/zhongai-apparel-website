import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const faqs = [
  {
    question: "Do you support OEM/ODM orders?",
    answer: "Yes. Support can cover product review, sample development, material and color confirmation, branding, bulk production, and packaging coordination.",
  },
  {
    question: "What products do you mainly manufacture?",
    answer: "Our main categories include seamless underwear, women's panties, activewear, sports bras, yoga wear, and seamless knit tops.",
  },
  {
    question: "Can we customize fabric, color, logo, and packaging?",
    answer: "Customization can include fabric composition, color, size range, heat transfer logo, labels, hangtags, polybags, and other packaging details.",
  },
  {
    question: "What is your MOQ?",
    answer: "MOQ depends on product type, fabric, color quantity, size range, and customization requirements. Share your details for a project-specific review.",
  },
  {
    question: "Can you help with sample development?",
    answer: "Yes. Samples can be developed from reference garments, specification sheets, technical drawings, images, or product concepts.",
  },
  {
    question: "How long does bulk production usually take?",
    answer: "Bulk lead time depends on product complexity, quantity, material availability, customization, and the production schedule. It can be reviewed after sample approval.",
  },
];

export function FAQ() {
  return (
    <section className="bg-[#f2eade] py-20 sm:py-28" aria-labelledby="faq-title">
      <div className="site-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <MotionReveal className="lg:sticky lg:top-8 lg:self-start">
          <SectionHeader
            eyebrow="Buyer Questions"
            title="Practical answers before you start"
            description="Common questions about seamless apparel manufacturing, customization, samples, MOQ, and production planning."
          />
        </MotionReveal>

        <MotionReveal className="border-t border-[#bfae9e]">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group border-b border-[#bfae9e]" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 marker:hidden">
                <h3 className="text-base font-semibold leading-7 text-[#211c18] sm:text-lg">
                  {faq.question}
                </h3>
                <span className="mt-1 flex size-6 shrink-0 items-center justify-center border border-[#8f7d6c] text-lg leading-none text-[#4a3e35] group-open:bg-[#2a221d] group-open:text-[#fffaf1]" aria-hidden="true">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">-</span>
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-[#6b6056]">
                {faq.answer}
              </p>
            </details>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
