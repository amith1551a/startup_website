"use client";

import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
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
import { Building2, Sparkles, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const companyDetailsSchema = z.object({
  companyName: z.string().min(1, "Company name is required").max(255),
});

type CompanyDetailsForm = z.infer<typeof companyDetailsSchema>;

export default function CompanyDetailsPage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();
  const [companyName, setCompanyName] = useState(formationData.companyName || "");

  const form = useForm<CompanyDetailsForm>({
    resolver: zodResolver(companyDetailsSchema),
    defaultValues: {
      companyName: formationData.companyName || "",
    },
  });

  const onSubmit = async (data: CompanyDetailsForm) => {
    updateFormationData("step3", {
      companyName: data.companyName,
    });
    await saveAsDraft();
    goToNextStep();
    router.push("/dashboard/companies/formation/members");
  };

  const entityType = formationData.entityType || "LLC";
  const stateOfFormation = formationData.stateOfFormation || "";
  
  // Get entity suffix
  const getEntitySuffix = () => {
    switch (entityType) {
      case "LLC": return "LLC";
      case "C_CORP": return "Inc.";
      case "S_CORP": return "Inc.";
      default: return "LLC";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Enhanced Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-lg shadow-blue-500/25">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Company Details
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Provide information about your business and give it a name that represents your vision
          </p>
        </div>

        {/* Summary Cards */}
        {(entityType || stateOfFormation) && (
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {entityType && (
              <Card className="relative overflow-hidden border-2 border-blue-200/50 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                <CardContent className="relative z-10 p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                      <Building2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Entity Type</p>
                      <p className="text-lg font-bold text-gray-900">{entityType.replace('_', '-')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            {stateOfFormation && (
              <Card className="relative overflow-hidden border-2 border-green-200/50 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />
                <CardContent className="relative z-10 p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Formation State</p>
                      <p className="text-lg font-bold text-gray-900">{stateOfFormation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Main Form Card */}
        <Card className="relative overflow-hidden border-2 border-gray-200/50 shadow-xl bg-white/80 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-indigo-500/5" />
          
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Company Information</CardTitle>
                <CardDescription className="text-base">
                  Enter your company name and establish your brand identity
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="relative z-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => {
                    const value = field.value || "";
                    const hasValue = value.length > 0;
                    
                    return (
                      <FormItem>
                        <FormLabel className="text-base font-semibold flex items-center gap-2">
                          <span>Company Name</span>
                          <span className="text-xs font-normal text-gray-500">
                            ({getEntitySuffix()})
                          </span>
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              placeholder={`Enter your company name (e.g., "Acme Corporation")`}
                              className={cn(
                                "h-14 text-base border-2 transition-all duration-300 pr-12",
                                hasValue
                                  ? "border-blue-500 bg-blue-50/50 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
                                  : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                              )}
                              {...field}
                              onChange={(e) => {
                                field.onChange(e);
                                setCompanyName(e.target.value);
                              }}
                            />
                            {hasValue && (
                              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                <CheckCircle2 className="h-5 w-5 text-blue-600 animate-in zoom-in duration-300" />
                              </div>
                            )}
                          </div>
                        </FormControl>
                        <FormDescription className="text-sm text-gray-600 flex items-start gap-2 pt-2">
                          <Sparkles className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>
                            This will be the legal name of your business entity. Make sure it's unique and complies with your state's naming requirements.
                          </span>
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                {/* Preview Section */}
                {companyName && (
                  <div className="p-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl border-2 border-blue-200/50 animate-in fade-in zoom-in duration-500">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="h-5 w-5 text-blue-600" />
                      <h3 className="font-semibold text-gray-900">Company Name Preview</h3>
                    </div>
                    <div className="p-4 bg-white/80 rounded-lg border border-gray-200 backdrop-blur-sm">
                      <p className="text-2xl font-bold text-gray-900">
                        {companyName} {getEntitySuffix()}
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        Your company will be registered as: <span className="font-semibold text-gray-900">{companyName} {getEntitySuffix()}</span>
                      </p>
                    </div>
                  </div>
                )}

                {/* Tips Section */}
                <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200/50">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex-shrink-0">
                      <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Naming Tips</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>Choose a name that's unique and not already taken in your state</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>Include the appropriate suffix (LLC, Inc., Corp.) as required</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>Avoid restricted words unless you have proper authorization</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>Keep it professional and memorable for your customers</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      goToPreviousStep();
                      router.push("/dashboard/companies/formation/state");
                    }}
                    className="w-full sm:w-auto px-8 py-6 text-base font-semibold border-2 hover:bg-gray-50 transition-all"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={!form.watch("companyName")}
                    className={cn(
                      "w-full sm:w-auto px-10 py-6 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg",
                      form.watch("companyName") && "animate-pulse"
                    )}
                  >
                    Continue to Members
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
