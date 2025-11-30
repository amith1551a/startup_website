"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Server, DollarSign, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type ITService = {
  id: string;
  service_type: string;
  status: "REQUESTED" | "SETUP_IN_PROGRESS" | "ACTIVE" | "SUSPENDED" | "CANCELLED";
  monthly_cost: number;
  setup_date?: string;
  created_at: string;
};

interface ServiceCardProps {
  service: ITService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const router = useRouter();

  const getStatusColor = (status: ITService["status"]) => {
    switch (status) {
      case "REQUESTED":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "SETUP_IN_PROGRESS":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "ACTIVE":
        return "bg-green-100 text-green-800 border-green-200";
      case "SUSPENDED":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "CANCELLED":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatServiceType = (type: string) => {
    return type
      .split("_")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <Card
      className="hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => router.push(`/dashboard/it-services/${service.id}`)}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Server className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg">
                {formatServiceType(service.service_type)}
              </CardTitle>
              <CardDescription className="mt-1">
                {service.status.replace("_", " ")}
              </CardDescription>
            </div>
          </div>
          <Badge className={getStatusColor(service.status)}>
            {service.status.replace("_", " ")}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign className="h-4 w-4" />
            <span className="font-medium">Monthly Cost:</span>
            <span>{formatCurrency(service.monthly_cost)}</span>
          </div>

          {service.setup_date && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Setup Date: {formatDate(service.setup_date)}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>Created: {formatDate(service.created_at)}</span>
          </div>

          <Button
            variant="ghost"
            className="w-full mt-4"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/it-services/${service.id}`);
            }}
          >
            View Details
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

