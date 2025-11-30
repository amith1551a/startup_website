"use client";

import { CheckCircle2, Users, Award, Shield } from "lucide-react";

const indicators = [
  { icon: Users, text: "10,000+ Businesses Formed", color: "text-blue-600" },
  { icon: Award, text: "98% Success Rate", color: "text-amber-600" },
  { icon: Shield, text: "Bank-Level Security", color: "text-green-600" },
  { icon: CheckCircle2, text: "100% Compliance Guarantee", color: "text-primary-600" },
];

export function TrustIndicators() {
  return (
    <section className="border-b border-primary-100 bg-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {indicators.map((indicator, index) => {
            const Icon = indicator.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center group cursor-default"
              >
                <div className="mb-4 rounded-[12px] bg-white p-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300 border-2 border-primary-100 group-hover:border-primary-300">
                  <Icon className="h-8 w-8 text-primary-500 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <p className="text-sm font-semibold text-text/70 group-hover:text-primary-500 transition-colors">
                  {indicator.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

