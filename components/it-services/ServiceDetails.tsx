"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, DollarSign, Calendar, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

type ITService = {
  id: string;
  service_type: string;
  status: "REQUESTED" | "SETUP_IN_PROGRESS" | "ACTIVE" | "SUSPENDED" | "CANCELLED";
  monthly_cost: number;
  setup_date?: string;
  created_at: string;
  updated_at: string;
};

interface ServiceDetailsProps {
  serviceId: string;
}

export function ServiceDetails({ serviceId }: ServiceDetailsProps) {
  const router = useRouter();
  const [service, setService] = useState<ITService | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServiceDetails();
  }, [serviceId]);

  const fetchServiceDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/it-services/${serviceId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch service");
      }
      const data = await response.json();
      setService(data.service);
    } catch (error) {
      console.error("Error fetching service:", error);
    } finally {
      setLoading(false);
    }
  };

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
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading service...</div>
        </CardContent>
      </Card>
    );
  }

  if (!service) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center space-y-4">
            <p className="text-gray-500">Service not found</p>
            <Link href="/dashboard/it-services">
              <Button variant="outline">Back to Services</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/it-services">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{formatServiceType(service.service_type)}</h1>
          <Badge className={getStatusColor(service.status)}>
            {service.status.replace("_", " ")}
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Service Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Server className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Service Type</p>
                <p className="font-semibold">{formatServiceType(service.service_type)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Monthly Cost</p>
                <p className="font-semibold">{formatCurrency(service.monthly_cost)}</p>
              </div>
            </div>

            {service.setup_date && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Setup Date</p>
                  <p className="font-semibold">{formatDate(service.setup_date)}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Created</p>
                <p className="font-semibold">{formatDate(service.created_at)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-2">Current Status</p>
                <Badge className={getStatusColor(service.status)}>
                  {service.status.replace("_", " ")}
                </Badge>
              </div>

              {service.status === "REQUESTED" && (
                <p className="text-sm text-gray-600">
                  Your service request has been submitted and is awaiting approval and setup.
                </p>
              )}

              {service.status === "SETUP_IN_PROGRESS" && (
                <p className="text-sm text-gray-600">
                  Your service is currently being set up. You'll be notified once it's ready.
                </p>
              )}

              {service.status === "ACTIVE" && (
                <p className="text-sm text-gray-600">
                  Your service is active and running. If you need assistance, please create a support ticket.
                </p>
              )}

              {service.status === "SUSPENDED" && (
                <p className="text-sm text-gray-600">
                  Your service has been suspended. Please contact support for more information.
                </p>
              )}

              {service.status === "CANCELLED" && (
                <p className="text-sm text-gray-600">
                  This service has been cancelled.
                </p>
              )}

              <Link href="/dashboard/it-services/tickets/new">
                <Button variant="outline" className="w-full">
                  Create Support Ticket
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

