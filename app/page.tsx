import { ContactCTA } from "@/components/sections/ContactCTA";
import { FactoryCapability } from "@/components/sections/FactoryCapability";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { OemProcess } from "@/components/sections/OemProcess";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { QualityControl } from "@/components/sections/QualityControl";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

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
