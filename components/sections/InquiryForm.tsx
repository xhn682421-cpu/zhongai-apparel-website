"use client";

import { FormEvent, useState } from "react";

const inputClass =
  "mt-2 min-h-12 w-full border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-700";

export function InquiryForm() {
  const [showNotice, setShowNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold text-slate-800">
        Name <span aria-hidden="true">*</span>
        <input
          className={inputClass}
          name="name"
          autoComplete="name"
          placeholder="Your name"
          required
        />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        Company
        <input
          className={inputClass}
          name="company"
          autoComplete="organization"
          placeholder="Company or brand name"
        />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        Email <span aria-hidden="true">*</span>
        <input
          className={inputClass}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="name@company.com"
          required
        />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        WhatsApp / Phone
        <input
          className={inputClass}
          name="phone"
          autoComplete="tel"
          placeholder="Include country code"
        />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        Product Type <span aria-hidden="true">*</span>
        <select
          className={inputClass}
          name="productType"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select a product category
          </option>
          <option>Seamless Underwear</option>
          <option>Women&apos;s Panties</option>
          <option>Seamless Activewear</option>
          <option>Sports Bra</option>
          <option>Yoga Wear</option>
          <option>Seamless Knit Tops</option>
          <option>Other</option>
        </select>
      </label>
      <label className="text-sm font-semibold text-slate-800">
        Estimated Quantity
        <input
          className={inputClass}
          name="quantity"
          placeholder="Example: 2,000 pcs per style"
        />
      </label>
      <label className="text-sm font-semibold text-slate-800 sm:col-span-2">
        Customization Needs
        <input
          className={inputClass}
          name="customization"
          placeholder="Fabric, color, size, logo, labels, packaging"
        />
      </label>
      <label className="text-sm font-semibold text-slate-800 sm:col-span-2">
        Project Description <span aria-hidden="true">*</span>
        <textarea
          className={`${inputClass} min-h-36 resize-y py-3`}
          name="projectDescription"
          placeholder="Tell us about your target market, product reference, specifications, and expected schedule."
          required
        />
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-7 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
        >
          Send Inquiry
        </button>
        {showNotice ? (
          <p className="mt-4 border-l-2 border-slate-900 pl-4 text-sm leading-6 text-slate-600">
            This is currently a front-end form preview. Your inquiry has not
            been sent. Connect an email or CRM service before launch.
          </p>
        ) : null}
      </div>
    </form>
  );
}
