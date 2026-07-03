"use client";

import { FormEvent, useState } from "react";

const inputClass =
  "mt-2 min-h-12 w-full border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-slate-700";

export function ZhInquiryForm() {
  const [showNotice, setShowNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold text-slate-800">
        姓名 <span aria-hidden="true">*</span>
        <input className={inputClass} name="name" autoComplete="name" placeholder="您的姓名" required />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        公司
        <input className={inputClass} name="company" autoComplete="organization" placeholder="公司或品牌名称" />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        邮箱 <span aria-hidden="true">*</span>
        <input className={inputClass} type="email" name="email" autoComplete="email" placeholder="name@company.com" required />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        WhatsApp / 电话
        <input className={inputClass} name="phone" autoComplete="tel" placeholder="请包含国家或地区代码" />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        产品类型 <span aria-hidden="true">*</span>
        <select className={inputClass} name="productType" defaultValue="" required>
          <option value="" disabled>请选择产品类型</option>
          <option>无缝内裤</option>
          <option>女士内裤</option>
          <option>无缝运动服饰</option>
          <option>运动文胸</option>
          <option>瑜伽服</option>
          <option>无缝针织上衣</option>
          <option>其他</option>
        </select>
      </label>
      <label className="text-sm font-semibold text-slate-800">
        预计数量
        <input className={inputClass} name="quantity" placeholder="例如：每款 2,000 件" />
      </label>
      <label className="text-sm font-semibold text-slate-800 sm:col-span-2">
        定制需求
        <input className={inputClass} name="customization" placeholder="面料、颜色、尺码、Logo、标签、包装" />
      </label>
      <label className="text-sm font-semibold text-slate-800 sm:col-span-2">
        项目描述 <span aria-hidden="true">*</span>
        <textarea
          className={`${inputClass} min-h-36 resize-y py-3`}
          name="projectDescription"
          placeholder="请说明目标市场、参考款式、规格要求和预计时间。"
          required
        />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-7 text-sm font-semibold text-white transition-colors hover:bg-slate-700">
          发送询盘
        </button>
        {showNotice ? (
          <p className="mt-4 border-l-2 border-slate-900 pl-4 text-sm leading-6 text-slate-600">
            当前为前端表单预览，您的询盘尚未发送。正式上线前需要接入邮箱或 CRM 服务。
          </p>
        ) : null}
      </div>
    </form>
  );
}
