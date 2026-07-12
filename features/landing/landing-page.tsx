import { SiteFooter } from "@/components/shared/site-footer"
import { SiteHeader } from "@/components/shared/site-header"

import { ContactSection } from "./components/contact-section"
import { HeroSection } from "./components/hero-section"
import { ModelsSection } from "./components/models-section"
import { PricingSection } from "./components/pricing-section"
import { ServicesSection } from "./components/services-section"
import { TechnologySection } from "./components/technology-section"
import { TestimonialsSection } from "./components/testimonials-section"
import { WhyUsSection } from "./components/why-us-section"

export function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#121316]">
      <SiteHeader />
      <main className="w-full">
        <HeroSection />
        <ServicesSection />
        <ModelsSection />
        <WhyUsSection />
        <TechnologySection />
        <PricingSection />
        {/* <TestimonialsSection /> */}
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
