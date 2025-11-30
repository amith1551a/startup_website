"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Building2, Plane, Server, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Company Formation",
    description:
      "Form your US business entity (LLC, C-Corp, S-Corp) quickly and efficiently. We handle all state filings and compliance requirements.",
    features: [
      "State selection guidance",
      "Registered agent service",
      "EIN application",
      "Operating agreement",
    ],
    href: "/formation",
  },
  {
    icon: Plane,
    title: "Immigration Services",
    description:
      "Expert visa and immigration support for entrepreneurs. Navigate E-2, L-1, O-1, EB-5, and other visa types with confidence.",
    features: [
      "Visa eligibility assessment",
      "Document preparation",
      "Attorney support",
      "Timeline tracking",
    ],
    href: "/immigration",
  },
  {
    icon: Server,
    title: "IT/MSP Support",
    description:
      "Complete IT infrastructure and managed services. Cloud setup, security, monitoring, and ongoing support for your business.",
    features: [
      "Cloud infrastructure (AWS/Azure/GCP)",
      "Google Workspace / Microsoft 365",
      "Cybersecurity & VPN",
      "24/7 monitoring & support",
    ],
    href: "/it-support",
  },
];

export function ServiceCards() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Comprehensive services for international entrepreneurs
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="flex flex-col group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary-300 rounded-[12px] bg-white"
              >
                <CardHeader>
                  <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-[12px] bg-gradient-to-br from-blue-500 to-blue-600 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary-500 transition-colors text-text">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base mt-2 text-text/70">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="mb-6 space-y-3 flex-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-techBlue font-bold mt-0.5">✓</span>
                        <span className="text-sm text-text/70">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={service.href} className="block">
                    <Button 
                      variant="outline" 
                      className="w-full group/btn hover:bg-blue-50 hover:text-blue-600 hover:border-blue-500 transition-all duration-300 rounded-[10px] border-primary-300 text-primary-500"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

