"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  Clock, 
  Shield, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  TrendingUp,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina",
  "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas",
  "Utah", "Vermont", "Virginia", "Washington", "West Virginia",
  "Wisconsin", "Wyoming", "District of Columbia",
];

const POPULAR_STATES = {
  Wyoming: {
    filingFee: 60,
    annualFee: 60,
    benefits: ["No state income tax", "Strong privacy protection", "Low fees"],
    processingTime: "1-2 business days",
    gradient: "from-yellow-400 to-orange-500",
    bgGradient: "from-yellow-50 to-orange-50",
    borderColor: "border-yellow-500",
    borderColorLight: "border-yellow-200",
    textColor: "text-yellow-600",
  },
  Delaware: {
    filingFee: 90,
    annualFee: 300,
    benefits: ["Business-friendly laws", "Court of Chancery", "Investor preference"],
    processingTime: "2-3 business days",
    gradient: "from-blue-500 to-indigo-600",
    bgGradient: "from-blue-50 to-indigo-50",
    borderColor: "border-blue-500",
    borderColorLight: "border-blue-200",
    textColor: "text-blue-600",
  },
  Nevada: {
    filingFee: 75,
    annualFee: 150,
    benefits: ["No state income tax", "No franchise tax", "Privacy protection"],
    processingTime: "2-3 business days",
    gradient: "from-green-500 to-emerald-600",
    bgGradient: "from-green-50 to-emerald-50",
    borderColor: "border-green-500",
    borderColorLight: "border-green-200",
    textColor: "text-green-600",
  },
  Texas: {
    filingFee: 300,
    annualFee: 0,
    benefits: ["No state income tax", "Large market", "Business-friendly"],
    processingTime: "3-5 business days",
    gradient: "from-red-500 to-pink-600",
    bgGradient: "from-red-50 to-pink-50",
    borderColor: "border-red-500",
    borderColorLight: "border-red-200",
    textColor: "text-red-600",
  },
};

export default function StatePage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();
  const [selectedState, setSelectedState] = useState<string>(
    formationData.stateOfFormation || ""
  );
  const [isUSResident, setIsUSResident] = useState<boolean>(
    formationData.isUSResident ?? true
  );

  const selectedStateInfo = selectedState && POPULAR_STATES[selectedState as keyof typeof POPULAR_STATES];
  const popularStateNames = Object.keys(POPULAR_STATES);

  const handleContinue = async () => {
    if (!selectedState) {
      alert("Please select a state");
      return;
    }

    updateFormationData("step2", {
      stateOfFormation: selectedState,
      isUSResident,
    });
    await saveAsDraft();
    goToNextStep();
    router.push("/dashboard/companies/formation/company-details");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Enhanced Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-lg shadow-blue-500/25">
            <MapPin className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Select Your Formation State
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choose the state where you want to form your business entity and set up your legal foundation
          </p>
        </div>

        {/* Residency Status Card */}
        <Card className="relative overflow-hidden border-2 border-gray-200/50 shadow-xl bg-white/80 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-indigo-500/5" />
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Residency Status</CardTitle>
                <CardDescription className="text-base">
                  This helps us recommend the best state for your needs
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative z-10 space-y-4">
            <div className="flex gap-4">
              <Button
                variant={isUSResident ? "default" : "outline"}
                onClick={() => setIsUSResident(true)}
                className={cn(
                  "flex-1 h-14 text-base font-semibold transition-all duration-300",
                  isUSResident
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "border-2 hover:border-blue-300 hover:bg-blue-50"
                )}
              >
                <CheckCircle2 className={cn("h-5 w-5 mr-2", isUSResident ? "opacity-100" : "opacity-0")} />
                US Resident
              </Button>
              <Button
                variant={!isUSResident ? "default" : "outline"}
                onClick={() => setIsUSResident(false)}
                className={cn(
                  "flex-1 h-14 text-base font-semibold transition-all duration-300",
                  !isUSResident
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "border-2 hover:border-blue-300 hover:bg-blue-50"
                )}
              >
                <CheckCircle2 className={cn("h-5 w-5 mr-2", !isUSResident ? "opacity-100" : "opacity-0")} />
                Non-US Resident
              </Button>
            </div>
            {!isUSResident && (
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50">
                <p className="text-sm text-gray-700 flex items-start gap-2">
                  <Sparkles className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>
                    <span className="font-semibold">Recommendation:</span> For non-US residents, we typically recommend Wyoming or Delaware for their business-friendly laws and privacy protection.
                  </span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Popular States Quick Select */}
        <Card className="relative overflow-hidden border-2 border-gray-200/50 shadow-xl bg-white/80 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-orange-500/5" />
          <CardHeader className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Popular States</CardTitle>
                  <CardDescription className="text-base">
                    Quick select from our most recommended options
                  </CardDescription>
                </div>
              </div>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0">
                Recommended
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularStateNames.map((state) => {
                const stateInfo = POPULAR_STATES[state as keyof typeof POPULAR_STATES];
                const isSelected = selectedState === state;
                return (
                  <button
                    key={state}
                    onClick={() => setSelectedState(state)}
                    className={cn(
                      "relative p-4 rounded-xl border-2 transition-all duration-300 text-left group overflow-hidden",
                      isSelected
                        ? `${stateInfo.borderColor} bg-gradient-to-br ${stateInfo.bgGradient} shadow-lg scale-105`
                        : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-md"
                    )}
                  >
                    <div className={cn(
                      "absolute inset-0 bg-gradient-to-br",
                      stateInfo.gradient,
                      "opacity-0 group-hover:opacity-5 transition-opacity",
                      isSelected && "opacity-10"
                    )} />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <span className={cn(
                          "font-bold text-lg",
                          isSelected ? "text-gray-900" : "text-gray-800"
                        )}>
                          {state}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className={cn("h-5 w-5", stateInfo.textColor)} />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="h-4 w-4" />
                        <span>From ${stateInfo.filingFee}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* State Selection Card */}
        <Card className="relative overflow-hidden border-2 border-gray-200/50 shadow-xl bg-white/80 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-teal-500/5 to-emerald-500/5" />
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-teal-600">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">State Selection</CardTitle>
                <CardDescription className="text-base">
                  Select the state where you want to form your business
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative z-10 space-y-6">
            <div>
              <Label htmlFor="state" className="text-base font-semibold mb-3 block">
                Formation State
              </Label>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger 
                  id="state" 
                  className={cn(
                    "h-14 text-base border-2 transition-all",
                    selectedState 
                      ? "border-blue-500 bg-blue-50/50" 
                      : "border-gray-300 hover:border-gray-400"
                  )}
                >
                  <SelectValue placeholder="Select a state" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px] !bg-white backdrop-blur-md border-gray-200 shadow-xl">
                  {US_STATES.map((state) => {
                    const isPopular = popularStateNames.includes(state);
                    return (
                      <SelectItem 
                        key={state} 
                        value={state}
                        className={cn(
                          "text-base py-3",
                          isPopular && "font-semibold"
                        )}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{state}</span>
                          {isPopular && (
                            <Badge variant="secondary" className="ml-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                              Popular
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* State Information Display */}
            {selectedStateInfo && (
              <div className={cn(
                "mt-6 p-6 rounded-2xl border-2 bg-gradient-to-br",
                selectedStateInfo.bgGradient,
                selectedStateInfo.borderColorLight,
                "shadow-lg animate-in fade-in zoom-in duration-500"
              )}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={cn(
                    "p-3 rounded-xl bg-gradient-to-br",
                    selectedStateInfo.gradient,
                    "shadow-lg"
                  )}>
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedState} Information
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                    <div className={cn(
                      "p-3 rounded-lg bg-gradient-to-br",
                      selectedStateInfo.gradient,
                      "shadow-md"
                    )}>
                      <DollarSign className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Filing Fee</p>
                      <p className="text-2xl font-bold text-gray-900">${selectedStateInfo.filingFee}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                    <div className={cn(
                      "p-3 rounded-lg bg-gradient-to-br",
                      selectedStateInfo.gradient,
                      "shadow-md"
                    )}>
                      <DollarSign className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Annual Fee</p>
                      <p className="text-2xl font-bold text-gray-900">${selectedStateInfo.annualFee}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                    <div className={cn(
                      "p-3 rounded-lg bg-gradient-to-br",
                      selectedStateInfo.gradient,
                      "shadow-md"
                    )}>
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Processing Time</p>
                      <p className="text-lg font-semibold text-gray-900">{selectedStateInfo.processingTime}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/50">
                    <div className={cn(
                      "p-3 rounded-lg bg-gradient-to-br",
                      selectedStateInfo.gradient,
                      "shadow-md"
                    )}>
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-600 mb-2">Key Benefits</p>
                      <ul className="space-y-2">
                        {selectedStateInfo.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-sm font-medium text-gray-800 flex items-start gap-2">
                            <CheckCircle2 className={cn("h-4 w-4 mt-0.5 flex-shrink-0", selectedStateInfo.textColor)} />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
          <Button 
            variant="outline" 
            onClick={() => {
              goToPreviousStep();
              router.push("/dashboard/companies/formation/entity-type");
            }}
            className="w-full sm:w-auto px-8 py-6 text-base font-semibold border-2 hover:bg-gray-50 transition-all"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={!selectedState}
            className={cn(
              "w-full sm:w-auto px-10 py-6 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg",
              selectedState && "animate-pulse"
            )}
          >
            Continue to Company Details
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
