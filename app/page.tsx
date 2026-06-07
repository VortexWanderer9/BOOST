import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import WhyBoost from "@/components/sections/WhyBoost";
import ProductShowcase from "@/components/sections/ProductShowcase";
import Benefits from "@/components/sections/Benefits";
import Testimonials from "@/components/sections/Testimonials";
import Lifestyle from "@/components/sections/Lifestyle";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhyBoost />
      <ProductShowcase />
      <Benefits />
      <Testimonials />
      <Lifestyle />
      <FAQ />
      <FinalCTA />
    </>
  );
}
