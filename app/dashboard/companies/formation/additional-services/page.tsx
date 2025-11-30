"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ADDITIONAL_SERVICES = [
  { id: "registered_agent", name: "Registered Agent Service", description: "Annual registered agent service" },
  { id: "virtual_mailbox", name: "Virtual Mailbox Address", description: "Professional business address" },
  { id: "business_phone", name: "Business Phone Number", description: "Dedicated business phone line" },
  { id: "business_email", name: "Business Email Setup", description: "Professional email accounts" },
  { id: "domain_registration", name: "Website Domain Registration", description: "Register your business domain" },
  { id: "business_license", name: "Business License Research", description: "Research required licenses" },
  { id: "s_corp_election", name: "S-Corp Tax Election", description: "File S-Corp election with IRS" },
  { id: "foreign_qualification", name: "Foreign Qualification", description: "Multi-state business registration" },
];

export default function AdditionalServicesPage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();
  
  const [selectedServices, setSelectedServices] = useState<string[]>(
    formationData.additionalServices || []
  );

  const toggleService = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      setSelectedServices(selectedServices.filter((id) => id !== serviceId));
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const handleContinue = async () => {
    updateFormationData("step6", {
      additionalServices: selectedServices,
    });
    await saveAsDraft();
    goToNextStep();
    router.push("/dashboard/companies/formation/agreements");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Additional Services
        </h2>
        <p className="text-gray-600">
          Select any additional services you need (optional)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {ADDITIONAL_SERVICES.map((service) => {
          const isSelected = selectedServices.includes(service.id);
          return (
            <Card
              key={service.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? "ring-2 ring-blue-600 border-blue-600" : ""
              }`}
              onClick={() => toggleService(service.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}}
                    className="h-5 w-5 mt-1"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{service.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => {
            goToPreviousStep();
            router.push("/dashboard/companies/formation/packages");
          }}
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Continue to Agreements
        </Button>
      </div>
    </div>
  );
}

