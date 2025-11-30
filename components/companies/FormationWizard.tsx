"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Check, Building2, MapPin, FileText, User } from "lucide-react";

// Form validation schema
const formationSchema = z.object({
  // Step 1: Company name and type
  name: z.string().min(1, "Company name is required").max(255, "Company name is too long"),
  type: z.enum(["LLC", "C_CORP", "S_CORP"], {
    required_error: "Please select a company type",
  }),

  // Step 2: State selection
  state: z.string().min(1, "State is required"),

  // Step 3: Business information
  address: z.string().optional(),

  // Step 4: Registered agent
  registered_agent: z.string().optional(),
});

type FormationFormData = z.infer<typeof formationSchema>;

const STEPS = [
  {
    id: 1,
    title: "Company Details",
    description: "Name and type",
    icon: Building2,
  },
  {
    id: 2,
    title: "State Selection",
    description: "Choose formation state",
    icon: MapPin,
  },
  {
    id: 3,
    title: "Business Info",
    description: "Business address",
    icon: FileText,
  },
  {
    id: 4,
    title: "Registered Agent",
    description: "Agent information",
    icon: User,
  },
  {
    id: 5,
    title: "Review",
    description: "Review and submit",
    icon: Check,
  },
];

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

interface FormationWizardProps {
  onSuccess: (companyId: string) => void;
  onCancel: () => void;
}

export function FormationWizard({ onSuccess, onCancel }: FormationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  const form = useForm<FormationFormData>({
    resolver: zodResolver(formationSchema),
    defaultValues: {
      name: "",
      type: undefined,
      state: "",
      address: "",
      registered_agent: "",
    },
    mode: "onChange",
  });

  const progress = (currentStep / STEPS.length) * 100;

  const nextStep = async () => {
    // Validate current step before proceeding
    let fieldsToValidate: (keyof FormationFormData)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ["name", "type"];
        break;
      case 2:
        fieldsToValidate = ["state"];
        break;
      case 3:
        fieldsToValidate = ["address"];
        break;
      case 4:
        fieldsToValidate = ["registered_agent"];
        break;
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid && currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const saveDraft = async () => {
    const formData = form.getValues();
    try {
      // Save to localStorage as draft
      localStorage.setItem("company_formation_draft", JSON.stringify(formData));
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 2000);
    } catch (error) {
      console.error("Error saving draft:", error);
    }
  };

  const loadDraft = () => {
    try {
      const draft = localStorage.getItem("company_formation_draft");
      if (draft) {
        const draftData = JSON.parse(draft);
        form.reset(draftData);
      }
    } catch (error) {
      console.error("Error loading draft:", error);
    }
  };

  const onSubmit = async (data: FormationFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/companies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create company");
      }

      const result = await response.json();
      
      // Clear draft on success
      localStorage.removeItem("company_formation_draft");
      
      onSuccess(result.company.id);
    } catch (error) {
      console.error("Error creating company:", error);
      alert(error instanceof Error ? error.message : "Failed to create company. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Load draft on mount
  useEffect(() => {
    loadDraft();
  }, []);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your company name"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    This will be the legal name of your business entity
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select company type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="LLC">LLC (Limited Liability Company)</SelectItem>
                      <SelectItem value="C_CORP">C Corporation</SelectItem>
                      <SelectItem value="S_CORP">S Corporation</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Choose the type of business entity you want to form
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Formation State</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a state" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="max-h-[300px]">
                      {US_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Select the state where you want to form your company
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Business Address (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter business address"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    The physical address of your business
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="registered_agent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Registered Agent (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter registered agent name or company"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    A registered agent receives legal documents on behalf of your company
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 5:
        const formData = form.getValues();
        return (
          <div className="space-y-4">
            <div className="rounded-lg border p-4 space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Company Name</p>
                <p className="text-base">{formData.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Company Type</p>
                <p className="text-base">{formData.type}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">State</p>
                <p className="text-base">{formData.state}</p>
              </div>
              {formData.address && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Business Address</p>
                  <p className="text-base">{formData.address}</p>
                </div>
              )}
              {formData.registered_agent && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Registered Agent</p>
                  <p className="text-base">{formData.registered_agent}</p>
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600">
              Please review all information before submitting. You can go back to make changes.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Company Formation Wizard</CardTitle>
            <CardDescription>
              Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1].title}
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={saveDraft}
            disabled={draftSaved}
          >
            {draftSaved ? "Draft Saved!" : "Save Draft"}
          </Button>
        </div>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Step Indicator */}
            <div className="flex items-center justify-between mb-6">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                
                return (
                  <div
                    key={step.id}
                    className="flex items-center flex-1"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                          isActive
                            ? "border-primary bg-primary text-primary-foreground"
                            : isCompleted
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-gray-300 bg-white text-gray-400"
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>
                      <div className="mt-2 text-center">
                        <p
                          className={`text-xs font-medium ${
                            isActive ? "text-primary" : "text-gray-500"
                          }`}
                        >
                          {step.title}
                        </p>
                      </div>
                    </div>
                    {index < STEPS.length - 1 && (
                      <div
                        className={`flex-1 h-0.5 mx-2 ${
                          isCompleted ? "bg-primary" : "bg-gray-300"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Step Content */}
            <div className="min-h-[300px]">{renderStepContent()}</div>

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4 border-t">
              <div>
                {currentStep > 1 && (
                  <Button type="button" variant="outline" onClick={prevStep}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                )}
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancel
                </Button>
                {currentStep < STEPS.length ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

