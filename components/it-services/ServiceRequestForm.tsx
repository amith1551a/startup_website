"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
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
import { Server, Loader2, Eye, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Form validation schema
const serviceRequestSchema = z.object({
  service_type: z.enum([
    "CLOUD_AWS",
    "CLOUD_AZURE",
    "CLOUD_GCP",
    "GOOGLE_WORKSPACE",
    "MICROSOFT_365",
    "CYBERSECURITY",
    "VPN",
    "BACKUP",
    "MONITORING",
  ], {
    required_error: "Please select a service type",
  }),
  monthly_cost: z.number().min(0, "Monthly cost must be positive"),
});

type ServiceRequestFormData = z.infer<typeof serviceRequestSchema>;

const SERVICE_TYPES = [
  { value: "CLOUD_AWS", label: "AWS Cloud Services", description: "Amazon Web Services cloud infrastructure" },
  { value: "CLOUD_AZURE", label: "Azure Cloud Services", description: "Microsoft Azure cloud infrastructure" },
  { value: "CLOUD_GCP", label: "Google Cloud Platform", description: "Google Cloud Platform services" },
  { value: "GOOGLE_WORKSPACE", label: "Google Workspace", description: "Gmail, Drive, Docs, and collaboration tools" },
  { value: "MICROSOFT_365", label: "Microsoft 365", description: "Office 365, Teams, and productivity suite" },
  { value: "CYBERSECURITY", label: "Cybersecurity", description: "Security monitoring and protection services" },
  { value: "VPN", label: "VPN Service", description: "Virtual Private Network for secure access" },
  { value: "BACKUP", label: "Backup Services", description: "Automated backup and recovery solutions" },
  { value: "MONITORING", label: "Monitoring Services", description: "Infrastructure and application monitoring" },
];

interface ServiceRequestFormProps {
  onSuccess?: (serviceId: string) => void;
  onCancel?: () => void;
}

export function ServiceRequestForm({ onSuccess, onCancel }: ServiceRequestFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const form = useForm<ServiceRequestFormData>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      monthly_cost: 0,
    },
  });

  const watchServiceType = form.watch("service_type");
  const watchMonthlyCost = form.watch("monthly_cost");

  const onSubmit = async (data: ServiceRequestFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/it-services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create service request");
      }

      const result = await response.json();
      
      if (onSuccess) {
        onSuccess(result.service.id);
      } else {
        router.push(`/dashboard/it-services/${result.service.id}`);
      }
    } catch (error) {
      console.error("Error creating service request:", error);
      alert(error instanceof Error ? error.message : "Failed to create service request");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Server className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>Request IT Service</CardTitle>
            <CardDescription>
              Submit a request for a new IT service or infrastructure
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="service_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Service Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SERVICE_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div>
                            <div className="font-medium">{type.label}</div>
                            <div className="text-xs text-gray-500">{type.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Choose the type of IT service you need
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="monthly_cost"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated Monthly Cost (USD)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormDescription>
                    Enter the estimated monthly cost for this service
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPreview(!showPreview)}
                disabled={!watchServiceType || !form.formState.isValid}
              >
                <Eye className="h-4 w-4 mr-2" />
                {showPreview ? "Hide Preview" : "Preview Request"}
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </Button>
              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Form>

        {/* Service Preview */}
        {showPreview && watchServiceType && (
          <Card className="mt-6 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Service Request Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Service Type</p>
                <p className="font-semibold">
                  {SERVICE_TYPES.find((t) => t.value === watchServiceType)?.label || watchServiceType}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {SERVICE_TYPES.find((t) => t.value === watchServiceType)?.description}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Estimated Monthly Cost</p>
                <p className="font-semibold text-lg">
                  {watchMonthlyCost > 0
                    ? new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                      }).format(watchMonthlyCost)
                    : "Not specified"}
                </p>
              </div>
              <div>
                <Badge variant="outline" className="bg-yellow-50">
                  Status: Requested (Pending Approval)
                </Badge>
              </div>
              <p className="text-sm text-gray-600">
                After submission, your request will be reviewed and you'll be notified once the service is set up.
              </p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}

