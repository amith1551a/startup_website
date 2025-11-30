"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Shield, TrendingUp, CheckCircle2, Sparkles } from "lucide-react";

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
    gradient: "from-blue-500 to-indigo-600",
    bgGradient: "from-blue-50 to-indigo-50",
    ringColor: "ring-blue-500",
    borderColor: "border-blue-500",
    shadowColor: "shadow-blue-500/30",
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
    gradient: "from-purple-500 to-pink-600",
    bgGradient: "from-purple-50 to-pink-50",
    ringColor: "ring-purple-500",
    borderColor: "border-purple-500",
    shadowColor: "shadow-purple-500/30",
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
    gradient: "from-emerald-500 to-teal-600",
    bgGradient: "from-emerald-50 to-teal-50",
    ringColor: "ring-emerald-500",
    borderColor: "border-emerald-500",
    shadowColor: "shadow-emerald-500/30",
  },
];

export default function EntityTypePage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, saveAsDraft } = useFormation();
  const [selectedType, setSelectedType] = useState<typeof ENTITY_TYPES[0]["id"] | null>(
    formationData.entityType || null
  );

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
    router.push("/dashboard/companies/formation/state");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Enhanced Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-lg shadow-blue-500/25">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Choose Your Business Entity Type
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Select the legal structure that best fits your business needs and sets the foundation for your success
          </p>
        </div>

        {/* Enhanced Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {ENTITY_TYPES.map((entity, index) => {
            const Icon = entity.icon;
            const isSelected = selectedType === entity.id;

            return (
              <div
                key={entity.id}
                className="group relative transform transition-all duration-500 hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card
                  className={`relative overflow-hidden cursor-pointer border-2 transition-all duration-300 h-full bg-white/80 backdrop-blur-sm ${
                    isSelected
                      ? `${entity.ringColor} ${entity.borderColor} ring-4 shadow-2xl ${entity.shadowColor}`
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-xl'
                  }`}
                  onClick={() => handleSelect(entity.id)}
                >
                  {/* Gradient Background Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${entity.bgGradient} opacity-0 transition-opacity duration-300 ${
                    isSelected ? 'opacity-100' : 'group-hover:opacity-50'
                  }`} />
                  
                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 z-10 animate-in fade-in zoom-in duration-300">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br ${entity.gradient} shadow-lg`}>
                        <CheckCircle2 className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  )}

                  <CardHeader className="relative z-10 pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${entity.gradient} shadow-lg transform transition-transform duration-300 ${
                        isSelected ? 'scale-110 rotate-3' : 'group-hover:scale-110 group-hover:rotate-3'
                      }`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      {entity.isPopular && (
                        <Badge className={`bg-gradient-to-r ${entity.gradient} text-white border-0 shadow-md animate-pulse`}>
                          <Sparkles className="h-3 w-3 mr-1" />
                          Most Popular
                        </Badge>
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 mb-1">
                        {entity.name}
                      </CardTitle>
                      <CardDescription className="text-sm font-medium text-gray-600">
                        {entity.fullName}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="relative z-10 space-y-5">
                    <p className="text-gray-700 leading-relaxed text-sm">
                      {entity.description}
                    </p>
                    
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Key Benefits
                      </h4>
                      <ul className="space-y-2.5">
                        {entity.benefits.map((benefit, idx) => (
                          <li 
                            key={idx} 
                            className="text-sm text-gray-700 flex items-start gap-3 group/benefit"
                          >
                            <div className={`flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${entity.gradient} mt-2 group-hover/benefit:scale-150 transition-transform`} />
                            <span className="leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`pt-4 border-t-2 ${
                      isSelected ? 'border-gray-300' : 'border-gray-100'
                    }`}>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        Best For
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {entity.bestFor}
                      </p>
                    </div>
                  </CardContent>

                  {/* Hover effect overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${entity.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
                </Card>
              </div>
            );
          })}
        </div>

        {/* Enhanced Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={() => router.push("/dashboard/companies")}
            className="w-full sm:w-auto px-8 py-6 text-base font-semibold border-2 hover:bg-gray-50 transition-all"
          >
            Cancel
          </Button>
          <Button
            onClick={handleContinue}
            disabled={!selectedType}
            className={`w-full sm:w-auto px-10 py-6 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg ${
              selectedType ? 'animate-pulse' : ''
            }`}
          >
            {selectedType ? (
              <>
                Continue to State Selection
                <TrendingUp className="ml-2 h-5 w-5" />
              </>
            ) : (
              'Select an Entity Type to Continue'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
