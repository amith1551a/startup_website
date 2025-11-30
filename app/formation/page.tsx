"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Building2, 
  MapPin, 
  FileText, 
  Users, 
  Package, 
  ShoppingCart, 
  FileCheck, 
  CreditCard,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield
} from "lucide-react";

const FORMATION_STEPS = [
  {
    step: 1,
    title: "Choose Entity Type",
    description: "Select LLC, C-Corp, S-Corp, or DAO LLC",
    icon: Building2,
    route: "/formation/entity-type",
  },
  {
    step: 2,
    title: "Select State",
    description: "Choose the best state for your business",
    icon: MapPin,
    route: "/formation/state",
  },
  {
    step: 3,
    title: "Company Details",
    description: "Enter your company name and business address",
    icon: FileText,
    route: "/formation/company-details",
  },
  {
    step: 4,
    title: "Members Information",
    description: "Add owners and their ownership percentages",
    icon: Users,
    route: "/formation/members",
  },
  {
    step: 5,
    title: "Select Package",
    description: "Choose your formation package",
    icon: Package,
    route: "/formation/packages",
  },
  {
    step: 6,
    title: "Additional Services",
    description: "Add optional services to your order",
    icon: ShoppingCart,
    route: "/formation/additional-services",
  },
  {
    step: 7,
    title: "Review Agreements",
    description: "Sign required legal documents",
    icon: FileCheck,
    route: "/formation/agreements",
  },
  {
    step: 8,
    title: "Payment",
    description: "Complete payment and submit your formation",
    icon: CreditCard,
    route: "/formation/review-payment",
  },
];

const BENEFITS = [
  {
    icon: Clock,
    title: "Fast & Simple",
    description: "Complete your formation in just a few minutes",
  },
  {
    icon: Shield,
    title: "Secure Process",
    description: "All your information is encrypted and secure",
  },
  {
    icon: CheckCircle2,
    title: "Expert Support",
    description: "Our team guides you through every step",
  },
];

export default function FormationPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleGetStarted = () => {
    // If not authenticated, redirect to login with return URL
    if (!session) {
      router.push("/login?returnTo=/formation/entity-type");
      return;
    }
    
    // If authenticated, go to first step
    router.push("/formation/entity-type");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Form Your US Business Entity
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Start your business journey in the United States with our simple,
              8-step formation process. We'll guide you through every step to
              get your company formed quickly and correctly.
            </p>
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Benefits Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="text-center border-2 hover:border-blue-500 transition-colors">
                  <CardHeader>
                    <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Process Steps */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Simple 8-Step Process
            </h2>
            <div className="space-y-6">
              {FORMATION_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === FORMATION_STEPS.length - 1;
                
                return (
                  <div key={step.step} className="flex gap-6">
                    {/* Step Number & Icon */}
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full font-bold text-lg shadow-lg">
                        {step.step}
                      </div>
                      {!isLast && (
                        <div className="h-20 w-0.5 bg-gray-300 mx-auto mt-2"></div>
                      )}
                    </div>

                    {/* Step Content */}
                    <Card className="flex-1 hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Icon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{step.title}</CardTitle>
                            <CardDescription className="text-base mt-1">
                              {step.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Form Your Company?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Start the process now and get your business formed in minutes
            </p>
            <Button
              onClick={handleGetStarted}
              size="lg"
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Start Formation Process
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
