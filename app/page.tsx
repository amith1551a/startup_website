import dynamic from "next/dynamic";
import { HeroSection } from "@/components/marketing/HeroSection";
import { TrustIndicators } from "@/components/marketing/TrustIndicators";
import { HowItWorks } from "@/components/marketing/HowItWorks";

// Lazy load heavy components
const ServiceCards = dynamic(() => import("@/components/marketing/ServiceCards").then(mod => ({ default: mod.ServiceCards })), {
  loading: () => (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-96 animate-pulse bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  ),
});
const PricingPreview = dynamic(() => import("@/components/marketing/PricingPreview").then(mod => ({ default: mod.PricingPreview })), {
  loading: () => (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="h-64 animate-pulse bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg" />
      </div>
    </div>
  ),
});
const Testimonials = dynamic(() => import("@/components/marketing/Testimonials").then(mod => ({ default: mod.Testimonials })), {
  loading: () => (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="h-64 animate-pulse bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg" />
      </div>
    </div>
  ),
});
const FAQ = dynamic(() => import("@/components/marketing/FAQ").then(mod => ({ default: mod.FAQ })), {
  loading: () => (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="h-64 animate-pulse bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg" />
      </div>
    </div>
  ),
});
const CTASection = dynamic(() => import("@/components/marketing/CTASection").then(mod => ({ default: mod.CTASection })), {
  loading: () => (
    <div className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600">
      <div className="container mx-auto px-4">
        <div className="h-32 animate-pulse bg-white/20 rounded-lg" />
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <HowItWorks />
      <ServiceCards />
      <PricingPreview />
      <Testimonials />
      <FAQ />
      <CTASection />
    </>
  );
}

