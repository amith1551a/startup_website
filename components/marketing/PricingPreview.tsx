import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Starter",
    price: "$299",
    period: "one-time",
    description: "Perfect for solo entrepreneurs",
    features: [
      "LLC Formation",
      "EIN Application",
      "Operating Agreement",
      "1 Month Support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$499",
    period: "one-time",
    description: "Most popular for growing businesses",
    features: [
      "Everything in Starter",
      "C-Corp or S-Corp Option",
      "Registered Agent (1 Year)",
      "3 Months Support",
      "Immigration Consultation",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Complete solution with ongoing support",
    features: [
      "Everything in Professional",
      "Ongoing Compliance",
      "IT Infrastructure Setup",
      "Dedicated Account Manager",
      "Priority Support",
    ],
    popular: false,
  },
];

export function PricingPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the package that fits your needs. All packages include expert
            support.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:scale-105 ${
                pkg.popular 
                  ? "border-primary-600 border-2 shadow-lg hover:border-blue-600" 
                  : "hover:border-blue-400 hover:shadow-lg"
              }`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-100 text-black border border-blue-300">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  {pkg.period && (
                    <span className="text-gray-500 ml-2">{pkg.period}</span>
                  )}
                </div>
                <CardDescription className="mt-2 text-base">
                  {pkg.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/packages" className="block">
                  <Button
                    variant={pkg.popular ? "default" : "outline"}
                    className={`w-full ${pkg.popular ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}`}
                  >
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/packages">
            <Button 
              variant="link" 
              className="text-blue-600 hover:text-blue-700 hover:scale-105 transition-all duration-300 hover:underline font-semibold"
            >
              View All Packages & Features →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

