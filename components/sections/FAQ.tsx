const faqs = [
  {
    question: "Do you support OEM/ODM orders?",
    answer:
      "Yes. We support OEM/ODM projects for overseas brands, including product development, material and color confirmation, sampling, branding, bulk production, and packaging coordination.",
  },
  {
    question: "What products do you mainly manufacture?",
    answer:
      "Our main categories include seamless underwear, women's panties, seamless activewear, sports bras, yoga wear, seamless knit tops, and related private label apparel.",
  },
  {
    question: "Can we customize fabric, color, logo, and packaging?",
    answer:
      "Yes. Customization can include fabric composition, color, size range, logo application, labels, hangtags, polybags, and other packaging details, subject to product and order requirements.",
  },
  {
    question: "What is your MOQ?",
    answer:
      "MOQ depends on the product style, material, color quantity, size range, and customization requirements. Please share your product details so we can review a suitable order quantity with you.",
  },
  {
    question: "Can you help with sample development?",
    answer:
      "Yes. We can develop samples from reference garments, specification sheets, technical drawings, or product concepts. Sample details and timing are confirmed after the requirements are reviewed.",
  },
  {
    question: "How long does bulk production usually take?",
    answer:
      "Production time varies by order quantity, material availability, customization, and factory schedule. A more accurate timeline can be confirmed after sample approval and final order details are agreed.",
  },
];

export function FAQ() {
  return (
    <section className="bg-white py-18 sm:py-24" aria-labelledby="faq-title">
      <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm font-semibold uppercase text-slate-600">
            Buyer Information
          </p>
          <h2
            id="faq-title"
            className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
            Common questions from overseas buyers about seamless apparel
            manufacturing, OEM/ODM service, customization, samples, MOQ, and
            production.
          </p>
        </div>

        <div className="border-t border-slate-300">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group border-b border-slate-300"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left marker:hidden">
                <h3 className="text-base font-semibold leading-7 text-slate-950 sm:text-lg">
                  {faq.question}
                </h3>
                <span
                  className="mt-1 flex size-6 shrink-0 items-center justify-center border border-slate-400 text-lg leading-none text-slate-700 group-open:bg-slate-900 group-open:text-white"
                  aria-hidden="true"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">-</span>
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
