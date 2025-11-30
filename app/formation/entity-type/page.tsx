"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Shield, TrendingUp, Users } from "lucide-react";

const ENTITY_TYPES = [
  {
    id: "LLC" as const,
    name: "LLC",
    fullName: "Limited Liability Company",
    description: "The most popular choice for small businesses. Offers liability protection with flexible tax options.",
    benefits: [
      "Pass-through taxation (no double taxation)",
      "Limited personal liability",
      "Flexible management structure",
      "Minimal compliance requirements"
    ],
    bestFor: "Small businesses, startups, and entrepreneurs",
    icon: Building2,
    isPopular: true,
  },
  {
    id: "C_CORP" as const,
    name: "C-Corporation",
    fullName: "C Corporation",
    description: "Ideal for businesses planning to raise capital or go public. Separate legal entity with shareholders.",
    benefits: [
      "Unlimited shareholders",
      "Can issue multiple classes of stock",
      "Attractive to investors",
      "Potential for lower tax rates on retained earnings"
    ],
    bestFor: "Companies seeking investment or planning to go public",
    icon: TrendingUp,
    isPopular: false,
  },
  {
    id: "S_CORP" as const,
    name: "S-Corporation",
    fullName: "S Corporation",
    description: "Tax-advantaged structure that avoids double taxation while maintaining corporate benefits.",
    benefits: [
      "Pass-through taxation",
      "Limited liability protection",
      "Avoid double taxation",
      "Potential tax savings on self-employment"
    ],
    bestFor: "Profitable businesses with few shareholders",
    icon: Shield,
    isPopular: false,
  },
  {
    id: "DAO_LLC" as const,
    name: "DAO LLC",
    fullName: "Decentralized Autonomous Organization LLC",
    description: "Modern structure for blockchain and crypto businesses. Combines LLC benefits with DAO governance.",
    benefits: [
      "LLC liability protection",
      "Decentralized governance",
      "Token-based ownership",
      "Blockchain integration"
    ],
    bestFor: "Blockchain, crypto, and Web3 businesses",
    icon: Users,
    isPopular: false,
  },
];

export default function EntityTypePage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, saveAsDraft } = useFormation();
  const [selectedType, setSelectedType] = useState<typeof ENTITY_TYPES[0]["id"] | null>(
    formationData.entityType || null
  );

  // Authentication is handled by FormationPageWrapper, so no need to check here

  const handleSelect = (type: typeof ENTITY_TYPES[0]["id"]) => {
    setSelectedType(type);
    updateFormationData("step1", { entityType: type });
  };

  const handleContinue = async () => {
    if (!selectedType) {
      alert("Please select an entity type");
      return;
    }

    await saveAsDraft();
    goToNextStep();
    router.push("/formation/state");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Choose Your Business Entity Type
        </h2>
        <p className="text-gray-600">
          Select the legal structure that best fits your business needs
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {ENTITY_TYPES.map((entity) => {
          const Icon = entity.icon;
          const isSelected = selectedType === entity.id;

          return (
            <Card
              key={entity.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                isSelected ? "ring-2 ring-blue-600 border-blue-600" : ""
              }`}
              onClick={() => handleSelect(entity.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isSelected ? "bg-blue-100" : "bg-gray-100"
                    }`}>
                      <Icon className={`h-6 w-6 ${
                        isSelected ? "text-blue-600" : "text-gray-600"
                      }`} />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{entity.name}</CardTitle>
                      <CardDescription>{entity.fullName}</CardDescription>
                    </div>
                  </div>
                  {entity.isPopular && (
                    <Badge variant="secondary">Most Popular</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{entity.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">
                    Key Benefits:
                  </h4>
                  <ul className="space-y-1">
                    {entity.benefits.map((benefit, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-xs text-gray-500">
                    <span className="font-semibold">Best for:</span> {entity.bestFor}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => router.push("/formation")}
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedType}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Continue to State Selection
        </Button>
      </div>
    </div>
  );
}

