import { Hero } from "@/components/home/Hero";
import { CompanyBlurb } from "@/components/home/CompanyBlurb";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyNexra } from "@/components/home/WhyNexra";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <CompanyBlurb />
      <ServicesOverview />
      <WhyNexra />
      <HowItWorks />
      <CTA />
    </>
  );
}
