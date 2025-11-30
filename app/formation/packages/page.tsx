"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const PACKAGES = [
  {
    id: "STARTER" as const,
    name: "Starter Package",
    price: 297,
    description: "Essential formation services to get your business started",
    features: [
      "LLC Formation",
      "Registered Agent (1 year free)",
      "Operating Agreement",
      "EIN Application",
      "State filing",
    ],
  },
  {
    id: "SILVER_COMPLIANCE" as const,
    name: "Silver Compliance",
    price: 497,
    description: "Complete formation with ongoing compliance support",
    features: [
      "Everything in Starter",
      "Annual state filings",
      "IRS tax filings",
      "CPA consultation",
      "Compliance calendar",
    ],
    popular: true,
  },
  {
    id: "GOLD_STANDARDS" as const,
    name: "Gold Standards",
    price: 797,
    description: "Full-service business formation and management",
    features: [
      "Everything in Silver Compliance",
      "Bookkeeping services",
      "Monthly financial reports",
      "Tax preparation",
      "Business bank account assistance",
    ],
  },
];

const ADD_ONS = [
  { id: "bank_account", name: "Business Bank Account Setup", price: 100 },
  { id: "boi_filing", name: "BOI Filing", price: 50 },
  { id: "operating_agreement_custom", name: "Operating Agreement Customization", price: 75 },
  { id: "trademark_search", name: "Trademark Search", price: 150 },
];

export default function PackagesPage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();
  
  const [selectedPackage, setSelectedPackage] = useState<typeof PACKAGES[0]["id"] | null>(
    formationData.selectedPackage || null
  );
  const [addOns, setAddOns] = useState<string[]>(formationData.addOns || []);
  const [discountCode, setDiscountCode] = useState(formationData.discountCode || "");

  const basePrice = selectedPackage ? PACKAGES.find((p) => p.id === selectedPackage)?.price || 0 : 0;
  const addOnsPrice = addOns.reduce((sum, id) => {
    const addOn = ADD_ONS.find((a) => a.id === id);
    return sum + (addOn?.price || 0);
  }, 0);
  const totalPrice = basePrice + addOnsPrice;

  const handleContinue = async () => {
    if (!selectedPackage) {
      alert("Please select a package");
      return;
    }

    updateFormationData("step5", {
      selectedPackage,
      addOns,
      discountCode: discountCode || undefined,
    });
    await saveAsDraft();
    goToNextStep();
    router.push("/formation/additional-services");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Select Your Service Package
        </h2>
        <p className="text-gray-600">
          Choose the package that best fits your needs
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PACKAGES.map((pkg) => {
          const isSelected = selectedPackage === pkg.id;
          return (
            <Card
              key={pkg.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                isSelected ? "ring-2 ring-blue-600 border-blue-600" : ""
              } ${pkg.popular ? "border-blue-200" : ""}`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              {pkg.popular && (
                <div className="bg-blue-600 text-white text-center py-1 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle>{pkg.name}</CardTitle>
                <CardDescription>{pkg.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">${pkg.price}</span>
                  <span className="text-gray-600 ml-2">+ state fees</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add-On Services</CardTitle>
          <CardDescription>Enhance your package with additional services</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {ADD_ONS.map((addOn) => {
            const isSelected = addOns.includes(addOn.id);
            return (
              <div
                key={addOn.id}
                className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => {
                  if (isSelected) {
                    setAddOns(addOns.filter((id) => id !== addOn.id));
                  } else {
                    setAddOns([...addOns, addOn.id]);
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}}
                    className="h-4 w-4"
                  />
                  <div>
                    <p className="font-medium">{addOn.name}</p>
                  </div>
                </div>
                <span className="font-semibold">+${addOn.price}</span>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {selectedPackage && (
              <div className="flex justify-between">
                <span>{PACKAGES.find((p) => p.id === selectedPackage)?.name}</span>
                <span>${basePrice}</span>
              </div>
            )}
            {addOns.map((id) => {
              const addOn = ADD_ONS.find((a) => a.id === id);
              return addOn ? (
                <div key={id} className="flex justify-between text-sm text-gray-600">
                  <span>{addOn.name}</span>
                  <span>+${addOn.price}</span>
                </div>
              ) : null;
            })}
            <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${totalPrice} + state fees</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => {
            goToPreviousStep();
            router.push("/formation/members");
          }}
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedPackage}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Continue to Additional Services
        </Button>
      </div>
    </div>
  );
}

