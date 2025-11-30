import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing & Packages | Business Platform",
  description: "Choose the perfect package for your business needs. Flexible pricing for company formation, immigration, and IT services.",
  openGraph: {
    title: "Pricing & Packages | Business Platform",
    description: "Choose the perfect package for your business needs.",
    type: "website",
  },
};

// Note: These are hardcoded packages. For production, packages should be seeded in the database.
// The checkout flow expects packages to exist in the database with matching names.
const packages = [
  {
    id: null, // Will be fetched from database or matched by name
    name: "Starter",
    price: "$299",
    period: "one-time",
    description: "Perfect for solo entrepreneurs starting their US business",
    popular: false,
    features: [
      "LLC Formation (any state)",
      "EIN (Tax ID) Application",
      "Operating Agreement Template",
      "State Filing Fees Included",
      "1 Month Email Support",
      "Basic Document Storage",
    ],
    cta: "Get Started",
  },
  {
    id: null,
    name: "Professional",
    price: "$499",
    period: "one-time",
    description: "Most popular for growing businesses with additional needs",
    popular: true,
    features: [
      "Everything in Starter",
      "C-Corp or S-Corp Option",
      "Registered Agent Service (1 Year)",
      "Custom Operating Agreement/Bylaws",
      "3 Months Email & Phone Support",
      "Immigration Consultation (30 min)",
      "Priority Document Processing",
      "Advanced Document Storage",
    ],
    cta: "Get Started",
  },
  {
    id: null,
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Complete solution with ongoing compliance and IT support",
    popular: false,
    features: [
      "Everything in Professional",
      "Ongoing Compliance Management",
      "Annual Report Filing",
      "IT Infrastructure Setup",
      "Cloud Services (AWS/Azure/GCP)",
      "Google Workspace / Microsoft 365",
      "Dedicated Account Manager",
      "Priority 24/7 Support",
      "Unlimited Document Storage",
      "Custom Integrations",
    ],
    cta: "Contact Sales",
  },
];

const comparisonFeatures = [
  {
    category: "Formation Services",
    features: [
      { name: "LLC Formation", starter: true, professional: true, enterprise: true },
      { name: "C-Corp Formation", starter: false, professional: true, enterprise: true },
      { name: "S-Corp Formation", starter: false, professional: true, enterprise: true },
      { name: "State Selection Guidance", starter: true, professional: true, enterprise: true },
      { name: "EIN Application", starter: true, professional: true, enterprise: true },
      { name: "Operating Agreement/Bylaws", starter: "Template", professional: "Custom", enterprise: "Custom" },
    ],
  },
  {
    category: "Support & Services",
    features: [
      { name: "Registered Agent", starter: false, professional: "1 Year", enterprise: "Ongoing" },
      { name: "Email Support", starter: "1 Month", professional: "3 Months", enterprise: "Unlimited" },
      { name: "Phone Support", starter: false, professional: "3 Months", enterprise: "24/7" },
      { name: "Account Manager", starter: false, professional: false, enterprise: true },
      { name: "Immigration Consultation", starter: false, professional: "30 min", enterprise: "Unlimited" },
    ],
  },
  {
    category: "IT Services",
    features: [
      { name: "Cloud Infrastructure Setup", starter: false, professional: false, enterprise: true },
      { name: "Google Workspace / Microsoft 365", starter: false, professional: false, enterprise: true },
      { name: "Cybersecurity Setup", starter: false, professional: false, enterprise: true },
      { name: "VPN Configuration", starter: false, professional: false, enterprise: true },
      { name: "Backup Solutions", starter: false, professional: false, enterprise: true },
    ],
  },
  {
    category: "Compliance",
    features: [
      { name: "Ongoing Compliance Management", starter: false, professional: false, enterprise: true },
      { name: "Annual Report Filing", starter: false, professional: false, enterprise: true },
      { name: "Tax Filing Support", starter: false, professional: false, enterprise: true },
      { name: "Document Storage", starter: "Basic", professional: "Advanced", enterprise: "Unlimited" },
    ],
  },
];

export default function PackagesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Choose Your Package
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Select the package that best fits your needs. All packages include
          expert support and guidance throughout the process.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {packages.map((pkg, index) => (
          <Card
            key={index}
            className={`relative flex flex-col ${
              pkg.popular
                ? "border-primary-600 border-2 shadow-lg scale-105"
                : ""
            }`}
          >
            {pkg.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600">
                Most Popular
              </Badge>
            )}
            <CardHeader>
              <CardTitle className="text-3xl mb-2">{pkg.name}</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-bold">{pkg.price}</span>
                {pkg.period && (
                  <span className="text-gray-500 ml-2">/{pkg.period}</span>
                )}
              </div>
              <CardDescription className="mt-4 text-base">
                {pkg.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              {pkg.name === "Enterprise" ? (
                <Link href="/book-consultation" className="block">
                  <Button
                    variant={pkg.popular ? "default" : "outline"}
                    className="w-full"
                    size="lg"
                  >
                    {pkg.cta}
                  </Button>
                </Link>
              ) : (
                <Link href={`/checkout?packageName=${encodeURIComponent(pkg.name)}`} className="block">
                  <Button
                    variant={pkg.popular ? "default" : "outline"}
                    className="w-full"
                    size="lg"
                  >
                    {pkg.cta}
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Comparison Table */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Detailed Feature Comparison
        </h2>
        <div className="space-y-12">
          {comparisonFeatures.map((category, catIdx) => (
            <div key={catIdx}>
              <h3 className="text-xl font-semibold mb-6 text-gray-900">
                {category.category}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-semibold text-gray-900">
                        Feature
                      </th>
                      <th className="text-center p-4 font-semibold text-gray-900">
                        Starter
                      </th>
                      <th className="text-center p-4 font-semibold text-gray-900">
                        Professional
                      </th>
                      <th className="text-center p-4 font-semibold text-gray-900">
                        Enterprise
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.features.map((feature, featIdx) => (
                      <tr
                        key={featIdx}
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="p-4 text-gray-700">{feature.name}</td>
                        <td className="p-4 text-center">
                          {feature.starter === true ? (
                            <Check className="h-5 w-5 text-primary-600 mx-auto" />
                          ) : feature.starter === false ? (
                            <span className="text-gray-400">—</span>
                          ) : (
                            <span className="text-sm text-gray-600">
                              {feature.starter}
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {feature.professional === true ? (
                            <Check className="h-5 w-5 text-primary-600 mx-auto" />
                          ) : feature.professional === false ? (
                            <span className="text-gray-400">—</span>
                          ) : (
                            <span className="text-sm text-gray-600">
                              {feature.professional}
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {feature.enterprise === true ? (
                            <Check className="h-5 w-5 text-primary-600 mx-auto" />
                          ) : feature.enterprise === false ? (
                            <span className="text-gray-400">—</span>
                          ) : (
                            <span className="text-sm text-gray-600">
                              {feature.enterprise}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-primary-50 rounded-lg p-12">
        <h2 className="text-3xl font-bold mb-4">
          Not Sure Which Package to Choose?
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Book a free consultation and we'll help you select the perfect package
          for your needs.
        </p>
        <Link href="/book-consultation">
          <Button size="lg">Book Free Consultation</Button>
        </Link>
      </div>
    </div>
  );
}

