"use client";

import { useState, useEffect } from "react";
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
import { MapPin, DollarSign, Clock, Shield } from "lucide-react";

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
  },
  Delaware: {
    filingFee: 90,
    annualFee: 300,
    benefits: ["Business-friendly laws", "Court of Chancery", "Investor preference"],
    processingTime: "2-3 business days",
  },
  Nevada: {
    filingFee: 75,
    annualFee: 150,
    benefits: ["No state income tax", "No franchise tax", "Privacy protection"],
    processingTime: "2-3 business days",
  },
  Texas: {
    filingFee: 300,
    annualFee: 0,
    benefits: ["No state income tax", "Large market", "Business-friendly"],
    processingTime: "3-5 business days",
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
    router.push("/formation/company-details");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Select Your Formation State
        </h2>
        <p className="text-gray-600">
          Choose the state where you want to form your business entity
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Residency Status</CardTitle>
          <CardDescription>
            Are you a US resident? This helps us recommend the best state for your needs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button
              variant={isUSResident ? "default" : "outline"}
              onClick={() => setIsUSResident(true)}
              className={isUSResident ? "bg-blue-600" : ""}
            >
              US Resident
            </Button>
            <Button
              variant={!isUSResident ? "default" : "outline"}
              onClick={() => setIsUSResident(false)}
              className={!isUSResident ? "bg-blue-600" : ""}
            >
              Non-US Resident
            </Button>
          </div>
          {!isUSResident && (
            <p className="mt-4 text-sm text-gray-600">
              💡 For non-US residents, we typically recommend Wyoming or Delaware for their business-friendly laws and privacy protection.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>State Selection</CardTitle>
          <CardDescription>
            Select the state where you want to form your business
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="state">Formation State</Label>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger id="state" className="mt-2">
                <SelectValue placeholder="Select a state" />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {US_STATES.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                    {POPULAR_STATES[state as keyof typeof POPULAR_STATES] && (
                      <span className="ml-2 text-xs text-blue-600">(Popular)</span>
                    )}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedStateInfo && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                {selectedState} Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <DollarSign className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Filing Fee</p>
                    <p className="text-lg font-bold">${selectedStateInfo.filingFee}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <DollarSign className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Annual Fee</p>
                    <p className="text-lg font-bold">${selectedStateInfo.annualFee}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Processing Time</p>
                    <p className="text-sm">{selectedStateInfo.processingTime}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Key Benefits</p>
                    <ul className="text-sm space-y-1">
                      {selectedStateInfo.benefits.map((benefit, idx) => (
                        <li key={idx}>• {benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={() => {
          goToPreviousStep();
          router.push("/formation/entity-type");
        }}>
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedState}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Continue to Company Details
        </Button>
      </div>
    </div>
  );
}

