import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us";
import { ProcessSection } from "@/components/sections/process";
import { CareerDestinationsSection } from "@/components/sections/portfolio";
import { StatsSection } from "@/components/sections/stats";
import { CertificationsSection } from "@/components/sections/tech-stack";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { HireNexAdvantageSection } from "@/components/sections/advantage";
import { TrainingSection } from "@/components/sections/pricing";
import { BlogPreviewSection } from "@/components/sections/blog-preview";
import { CTABannerSection } from "@/components/sections/cta-banner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <CareerDestinationsSection />
      <ProcessSection />
      <StatsSection />
      <CertificationsSection />
      <TestimonialsSection />
      <HireNexAdvantageSection />
      <TrainingSection />
      <BlogPreviewSection />
      <CTABannerSection />
    </>
  );
}
