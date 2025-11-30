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
import { ChevronLeft, ChevronRight, Check, FileText, User, Briefcase, GraduationCap, ClipboardList } from "lucide-react";

// Form validation schema
const visaApplicationSchema = z.object({
  // Step 1: Visa type selection
  visa_type: z.enum(["E2", "L1", "O1", "EB5", "H1B", "GREEN_CARD"], {
    required_error: "Please select a visa type",
  }),

  // Step 2: Personal information
  first_name: z.string().min(1, "First name is required").max(255),
  last_name: z.string().min(1, "Last name is required").max(255),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(1, "Nationality is required"),
  passport_number: z.string().optional(),
  passport_expiry: z.string().optional(),

  // Step 3: Employment information
  current_employer: z.string().optional(),
  job_title: z.string().optional(),
  years_of_experience: z.number().optional().or(z.string().transform((val) => val ? parseInt(val) : undefined)),

  // Step 4: Education background
  highest_education: z.string().optional(),
  university_name: z.string().optional(),
  graduation_year: z.number().optional().or(z.string().transform((val) => val ? parseInt(val) : undefined)),
});

type VisaApplicationFormData = z.infer<typeof visaApplicationSchema>;

const STEPS = [
  {
    id: 1,
    title: "Visa Type",
    description: "Select visa category",
    icon: FileText,
  },
  {
    id: 2,
    title: "Personal Info",
    description: "Your information",
    icon: User,
  },
  {
    id: 3,
    title: "Employment",
    description: "Work experience",
    icon: Briefcase,
  },
  {
    id: 4,
    title: "Education",
    description: "Educational background",
    icon: GraduationCap,
  },
  {
    id: 5,
    title: "Review",
    description: "Review and submit",
    icon: Check,
  },
];

const VISA_TYPES = [
  { value: "E2", label: "E-2 Investor Visa", description: "For investors from treaty countries" },
  { value: "L1", label: "L-1 Intracompany Transfer", description: "For executives/managers transferring to US" },
  { value: "O1", label: "O-1 Extraordinary Ability", description: "For individuals with extraordinary ability" },
  { value: "EB5", label: "EB-5 Investor", description: "For immigrant investors" },
  { value: "H1B", label: "H-1B Specialty Occupation", description: "For workers in specialty occupations" },
  { value: "GREEN_CARD", label: "Green Card", description: "Permanent residence application" },
];

const EDUCATION_LEVELS = [
  "High School",
  "Associate's Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "Doctorate",
  "Professional Degree",
];

interface VisaApplicationWizardProps {
  onSuccess: (caseId: string) => void;
  onCancel: () => void;
}

export function VisaApplicationWizard({ onSuccess, onCancel }: VisaApplicationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  const form = useForm<VisaApplicationFormData>({
    resolver: zodResolver(visaApplicationSchema),
    defaultValues: {
      visa_type: undefined,
      first_name: "",
      last_name: "",
      date_of_birth: "",
      nationality: "",
      passport_number: "",
      passport_expiry: "",
      current_employer: "",
      job_title: "",
      years_of_experience: undefined,
      highest_education: "",
      university_name: "",
      graduation_year: undefined,
    },
    mode: "onChange",
  });

  const progress = (currentStep / STEPS.length) * 100;

  const nextStep = async () => {
    // Validate current step before proceeding
    let fieldsToValidate: (keyof VisaApplicationFormData)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ["visa_type"];
        break;
      case 2:
        fieldsToValidate = ["first_name", "last_name", "date_of_birth", "nationality"];
        break;
      case 3:
        fieldsToValidate = [];
        break;
      case 4:
        fieldsToValidate = [];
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
      localStorage.setItem("visa_application_draft", JSON.stringify(formData));
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 2000);
    } catch (error) {
      console.error("Error saving draft:", error);
    }
  };

  const loadDraft = () => {
    try {
      const draft = localStorage.getItem("visa_application_draft");
      if (draft) {
        const draftData = JSON.parse(draft);
        form.reset(draftData);
      }
    } catch (error) {
      console.error("Error loading draft:", error);
    }
  };

  const onSubmit = async (data: VisaApplicationFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/immigration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create visa application");
      }

      const result = await response.json();
      
      // Clear draft on success
      localStorage.removeItem("visa_application_draft");
      
      onSuccess(result.case.id);
    } catch (error) {
      console.error("Error creating visa application:", error);
      alert(error instanceof Error ? error.message : "Failed to create visa application. Please try again.");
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
              name="visa_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visa Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select visa type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {VISA_TYPES.map((visa) => (
                        <SelectItem key={visa.value} value={visa.value}>
                          <div>
                            <div className="font-medium">{visa.label}</div>
                            <div className="text-xs text-gray-500">{visa.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Choose the type of visa you are applying for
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
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter first name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter last name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="date_of_birth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date of Birth</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nationality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nationality</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter nationality" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="passport_number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Passport Number (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter passport number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passport_expiry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Passport Expiry (Optional)</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="current_employer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Employer (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter current employer name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="job_title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Title (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter job title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="years_of_experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years of Experience (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter years of experience"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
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
              name="highest_education"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Highest Education Level (Optional)</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select education level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {EDUCATION_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="university_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>University Name (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter university name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="graduation_year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Graduation Year (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter graduation year"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 5:
        const formData = form.getValues();
        const selectedVisa = VISA_TYPES.find(v => v.value === formData.visa_type);
        return (
          <div className="space-y-4">
            <div className="rounded-lg border p-4 space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Visa Type</p>
                <p className="text-base">{selectedVisa?.label || formData.visa_type}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Name</p>
                <p className="text-base">{formData.first_name} {formData.last_name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Date of Birth</p>
                <p className="text-base">{formData.date_of_birth}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Nationality</p>
                <p className="text-base">{formData.nationality}</p>
              </div>
              {formData.current_employer && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Current Employer</p>
                  <p className="text-base">{formData.current_employer}</p>
                </div>
              )}
              {formData.highest_education && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Education</p>
                  <p className="text-base">{formData.highest_education}</p>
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
            <CardTitle>Visa Application Wizard</CardTitle>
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

