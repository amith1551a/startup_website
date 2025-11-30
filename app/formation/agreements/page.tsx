"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Download, Check } from "lucide-react";

const REQUIRED_DOCUMENTS = [
  {
    id: "terms_of_service",
    name: "Terms of Service Agreement",
    description: "Our terms and conditions for company formation services",
  },
  {
    id: "operating_agreement",
    name: "Operating Agreement",
    description: "Legal agreement governing your business operations",
  },
  {
    id: "service_agreement",
    name: "Service Agreement",
    description: "Scope of services, payment terms, and refund policy",
  },
  {
    id: "privacy_policy",
    name: "Privacy Policy & Consent",
    description: "Data usage agreement and consent to process information",
  },
];

export default function AgreementsPage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();
  
  const [agreements, setAgreements] = useState(
    formationData.agreements ||
      REQUIRED_DOCUMENTS.map((doc) => ({
        documentId: doc.id,
        documentName: doc.name,
        documentUrl: `/documents/${doc.id}.pdf`, // Placeholder
        agreed: false,
        signedBy: "",
        signature: "",
      }))
  );

  const [signatures, setSignatures] = useState<Record<string, string>>({});

  const updateAgreement = (docId: string, field: string, value: any) => {
    setAgreements(
      agreements.map((agreement) =>
        agreement.documentId === docId
          ? { ...agreement, [field]: value }
          : agreement
      )
    );
  };

  const allAgreed = agreements.every((a) => a.agreed && a.signature);

  const handleContinue = async () => {
    if (!allAgreed) {
      alert("Please read and sign all required agreements");
      return;
    }

    const signedAgreements = agreements.map((agreement) => ({
      ...agreement,
      signedAt: new Date(),
    }));

    updateFormationData("step7", {
      agreements: signedAgreements,
      allAgreementsAccepted: true,
    });
    await saveAsDraft();
    goToNextStep();
    router.push("/formation/review-payment");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Review & Sign Agreements
        </h2>
        <p className="text-gray-600">
          Please review and sign all required documents
        </p>
      </div>

      <div className="text-center mb-4">
        <p className="text-sm text-gray-600">
          {agreements.filter((a) => a.agreed && a.signature).length} of {agreements.length} documents signed
        </p>
      </div>

      {agreements.map((agreement, index) => (
        <Card key={agreement.documentId}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {agreement.documentName}
            </CardTitle>
            <CardDescription>{REQUIRED_DOCUMENTS.find((d) => d.id === agreement.documentId)?.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border rounded-lg p-4 bg-gray-50 min-h-[200px]">
              <p className="text-sm text-gray-600 mb-4">
                Document preview would appear here. In production, this would be a PDF viewer.
              </p>
              <p className="text-xs text-gray-500">
                Document: {agreement.documentUrl}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                checked={agreement.agreed}
                onCheckedChange={(checked) =>
                  updateAgreement(agreement.documentId, "agreed", checked)
                }
              />
              <Label className="text-sm">
                I have read and agree to the {agreement.documentName}
              </Label>
            </div>

            {agreement.agreed && (
              <div className="space-y-2">
                <Label>Electronic Signature *</Label>
                <Input
                  placeholder="Type your full name to sign"
                  value={signatures[agreement.documentId] || ""}
                  onChange={(e) => {
                    setSignatures({ ...signatures, [agreement.documentId]: e.target.value });
                    updateAgreement(agreement.documentId, "signature", e.target.value);
                    updateAgreement(agreement.documentId, "signedBy", e.target.value);
                  }}
                />
                <p className="text-xs text-gray-500">
                  By typing your name, you are electronically signing this document
                </p>
              </div>
            )}

            {agreement.agreed && agreement.signature && (
              <div className="flex items-center gap-2 text-green-600">
                <Check className="h-5 w-5" />
                <span className="text-sm font-medium">Signed</span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => {
            goToPreviousStep();
            router.push("/formation/additional-services");
          }}
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!allAgreed}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Continue to Review & Payment
        </Button>
      </div>
    </div>
  );
}

