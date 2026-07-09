import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FAQ } from "@/components/sections/FAQ";
import { FactoryPreview } from "@/components/sections/FactoryPreview";
import { Hero } from "@/components/sections/Hero";
import { OemProcess } from "@/components/sections/OemProcess";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { QualityControl } from "@/components/sections/QualityControl";
import { SampleLeadTime } from "@/components/sections/SampleLeadTime";

export const metadata: Metadata = {
  title: {
    absolute: "Seamless Underwear & Sportswear Manufacturer China | Zhongai Apparel",
  },
  description:
    "Zhongai Apparel is a Yiwu-based seamless underwear and sportswear OEM/ODM manufacturer.",
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/zh" },
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ProductCategories />
      <FactoryPreview />
      <OemProcess />
      <QualityControl />
      <SampleLeadTime />
      <FAQ />
      <ContactCTA />
    </>
  );
}
