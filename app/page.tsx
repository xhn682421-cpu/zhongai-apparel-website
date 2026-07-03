import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FactoryCapability } from "@/components/sections/FactoryCapability";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { OemProcess } from "@/components/sections/OemProcess";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { QualityControl } from "@/components/sections/QualityControl";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export const metadata: Metadata = {
  title: {
    absolute: "Seamless Underwear & Sportswear Manufacturer China | Diyuan Apparel",
  },
  description:
    "Diyuan Apparel is a Yiwu seamless underwear and sportswear manufacturer with 70 digital circular knitting machines and OEM/ODM support.",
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
      <WhyChooseUs />
      <FactoryCapability />
      <OemProcess />
      <QualityControl />
      <FAQ />
      <ContactCTA />
    </>
  );
}
