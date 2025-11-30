"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Check } from "lucide-react";

const REQUIRED_DOCUMENTS = [
  {
    id: "terms_and_conditions",
    name: "Terms and Conditions",
    description: "Our terms and conditions for company formation services",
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
        documentUrl: `/documents/${doc.id}.pdf`,
        agreed: false,
        signedBy: "",
        signature: "",
      }))
  );

  const updateAgreement = (docId: string, updates: Partial<typeof agreements[0]>) => {
    setAgreements((prevAgreements) =>
      prevAgreements.map((agreement) =>
        agreement.documentId === docId
          ? { ...agreement, ...updates }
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
    router.push("/dashboard/companies/formation/review-payment");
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


      {agreements.map((agreement) => (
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
                onCheckedChange={(checked) => {
                  updateAgreement(agreement.documentId, { agreed: checked === true });
                }}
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
                  value={agreement.signature || ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    updateAgreement(agreement.documentId, {
                      signature: value,
                      signedBy: value,
                    });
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

      <div className="space-y-4 pt-6">
        {!allAgreed && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              ⚠️ Please check the agreement checkbox and enter your signature to continue.
            </p>
          </div>
        )}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => {
              goToPreviousStep();
              router.push("/dashboard/companies/formation/additional-services");
            }}
          >
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={!allAgreed}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Review & Payment
          </Button>
        </div>
      </div>
    </div>
  );
}

