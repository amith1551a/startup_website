"use client";

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const companyDetailsSchema = z.object({
  companyName: z.string().min(1, "Company name is required").max(255),
  street: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  zipCode: z.string().min(5, "ZIP code is required"),
  useVirtualAddress: z.boolean().default(false),
  businessPurpose: z.string().max(500).optional(),
  industry: z.string().optional(),
});

type CompanyDetailsForm = z.infer<typeof companyDetailsSchema>;

export default function CompanyDetailsPage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();

  const form = useForm<CompanyDetailsForm>({
    resolver: zodResolver(companyDetailsSchema),
    defaultValues: {
      companyName: formationData.companyName || "",
      street: formationData.businessAddress?.street || "",
      city: formationData.businessAddress?.city || "",
      zipCode: formationData.businessAddress?.zipCode || "",
      useVirtualAddress: formationData.businessAddress?.useVirtualAddress || false,
      businessPurpose: formationData.businessPurpose || "",
      industry: formationData.industry || "",
    },
  });

  const onSubmit = async (data: CompanyDetailsForm) => {
    updateFormationData("step3", {
      companyName: data.companyName,
      businessAddress: {
        street: data.street,
        city: data.city,
        state: formationData.stateOfFormation || "",
        zipCode: data.zipCode,
        useVirtualAddress: data.useVirtualAddress,
      },
      businessPurpose: data.businessPurpose,
      industry: data.industry,
    });
    await saveAsDraft();
    goToNextStep();
    router.push("/formation/members");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Company Details
        </h2>
        <p className="text-gray-600">
          Provide information about your business
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>
            Enter your company name and business details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="companyName"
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

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Business Address</h3>
                
                <FormField
                  control={form.control}
                  name="street"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Street Address</FormLabel>
                      <FormControl>
                        <Input placeholder="123 Main St" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl>
                          <Input placeholder="City" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="zipCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ZIP Code</FormLabel>
                        <FormControl>
                          <Input placeholder="12345" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="useVirtualAddress"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Use virtual address service
                        </FormLabel>
                        <FormDescription>
                          We can provide a virtual business address for privacy
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="businessPurpose"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Purpose (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your business activities..."
                        className="min-h-[100px]"
                        maxLength={500}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      {field.value?.length || 0} / 500 characters
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Technology, Healthcare, Retail"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-between pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    goToPreviousStep();
                    router.push("/formation/state");
                  }}
                >
                  Back
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  Continue to Members
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

