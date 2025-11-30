"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";

export interface FormationData {
  // Step 1
  entityType?: "LLC" | "C_CORP" | "S_CORP" | "DAO_LLC";
  
  // Step 2
  stateOfFormation?: string;
  isUSResident?: boolean;
  
  // Step 3
  companyName?: string;
  businessAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    useVirtualAddress?: boolean;
  };
  businessPurpose?: string;
  industry?: string;
  
  // Step 4
  members?: Array<{
    id?: string;
    fullName: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
    ownershipPercentage: number;
    role: string;
    ssn?: string;
    citizenship: string;
    isPrimaryContact: boolean;
  }>;
  
  // Step 5
  selectedPackage?: "STARTER" | "SILVER_COMPLIANCE" | "GOLD_STANDARDS";
  addOns?: string[];
  discountCode?: string;
  
  // Step 6
  additionalServices?: string[];
  
  // Step 7
  agreements?: Array<{
    documentId: string;
    documentName: string;
    documentUrl: string;
    agreed: boolean;
    signedBy?: string;
    signature?: string;
    signedAt?: Date;
  }>;
  allAgreementsAccepted?: boolean;
  
  // Step 8
  billingEmail?: string;
  billingPhone?: string;
  billingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod?: string;
  certifications?: boolean[];
}

interface FormationContextType {
  formationData: FormationData;
  formationId: string | null;
  currentStep: number;
  updateFormationData: (step: string, data: any) => void;
  goToStep: (step: number) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  saveAsDraft: () => Promise<void>;
  loadDraft: () => Promise<void>;
  submitFormation: () => Promise<string>;
  isLoading: boolean;
  error: string | null;
}

const FormationContext = createContext<FormationContextType | null>(null);

export function FormationProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [formationData, setFormationData] = useState<FormationData>({});
  const [formationId, setFormationId] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load draft on mount
  useEffect(() => {
    if (session?.user) {
      loadDraft();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const updateFormationData = useCallback((step: string, data: any) => {
    setFormationData((prev) => ({
      ...prev,
      ...data,
    }));
  }, []);

  const saveAsDraft = useCallback(async () => {
    if (!session?.user) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/formation/save-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formationId,
          data: formationData,
          currentStep,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save draft");
      }

      const result = await response.json();
      if (result.formationId) {
        setFormationId(result.formationId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save draft");
    } finally {
      setIsLoading(false);
    }
  }, [formationData, currentStep, formationId, session]);

  const loadDraft = useCallback(async () => {
    if (!session?.user) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/formation/get-draft");

      if (response.ok) {
        const result = await response.json();
        if (result.formation) {
          setFormationData(result.formation);
          setFormationId(result.formation.id);
          setCurrentStep(result.formation.currentStep || 1);
        }
      }
    } catch (err) {
      console.error("Error loading draft:", err);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  const goToStep = useCallback((step: number) => {
    if (step >= 1 && step <= 8) {
      setCurrentStep(step);
    }
  }, []);

  const goToNextStep = useCallback(() => {
    if (currentStep < 8) {
      setCurrentStep(currentStep + 1);
      saveAsDraft();
    }
  }, [currentStep, saveAsDraft]);

  const goToPreviousStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep]);

  const submitFormation = useCallback(async (): Promise<string> => {
    if (!session?.user) {
      throw new Error("You must be logged in to submit a formation");
    }

    setIsLoading(true);
    setError(null);

    try {
      // If no formationId exists, create one first by saving as draft
      let currentFormationId = formationId;
      if (!currentFormationId) {
        const draftResponse = await fetch("/api/formation/save-draft", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            formationId: null,
            data: formationData,
            currentStep: currentStep,
          }),
        });

        if (!draftResponse.ok) {
          throw new Error("Failed to create formation");
        }

        const draftResult = await draftResponse.json();
        currentFormationId = draftResult.formationId;
        setFormationId(currentFormationId);
      }

      // Now submit the formation
      const response = await fetch("/api/formation/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formationId: currentFormationId,
          data: formationData,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to submit formation");
      }

      const result = await response.json();
      return result.formationId || currentFormationId;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to submit formation";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [formationData, formationId, currentStep, session]);

  const value: FormationContextType = {
    formationData,
    formationId,
    currentStep,
    updateFormationData,
    goToStep,
    goToNextStep,
    goToPreviousStep,
    saveAsDraft,
    loadDraft,
    submitFormation,
    isLoading,
    error,
  };

  return (
    <FormationContext.Provider value={value}>
      {children}
    </FormationContext.Provider>
  );
}

export function useFormation() {
  const context = useContext(FormationContext);
  if (!context) {
    throw new Error("useFormation must be used within FormationProvider");
  }
  return context;
}

