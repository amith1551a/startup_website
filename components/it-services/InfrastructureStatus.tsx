"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Server, CheckCircle, AlertCircle, XCircle, Loader2 } from "lucide-react";

type ServiceStatus = {
  service_type: string;
  status: "REQUESTED" | "SETUP_IN_PROGRESS" | "ACTIVE" | "SUSPENDED" | "CANCELLED";
  count: number;
};

export function InfrastructureStatus() {
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServiceStatus();
  }, []);

  const fetchServiceStatus = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/it-services");
      if (!response.ok) {
        throw new Error("Failed to fetch services");
      }

      const data = await response.json();
      const servicesList = data.services || [];

      // Group by service type and status
      const statusMap = new Map<string, ServiceStatus>();
      
      servicesList.forEach((service: any) => {
        const key = `${service.service_type}_${service.status}`;
        if (statusMap.has(key)) {
          statusMap.get(key)!.count++;
        } else {
          statusMap.set(key, {
            service_type: service.service_type,
            status: service.status,
            count: 1,
          });
        }
      });

      setServices(Array.from(statusMap.values()));
    } catch (error) {
      console.error("Error fetching service status:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: ServiceStatus["status"]) => {
    switch (status) {
      case "ACTIVE":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "SETUP_IN_PROGRESS":
        return <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />;
      case "SUSPENDED":
        return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case "CANCELLED":
        return <XCircle className="h-5 w-5 text-gray-600" />;
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: ServiceStatus["status"]) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800 border-green-200";
      case "SETUP_IN_PROGRESS":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "SUSPENDED":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "CANCELLED":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  const formatServiceType = (type: string) => {
    return type
      .split("_")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ");
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading infrastructure status...</div>
        </CardContent>
      </Card>
    );
  }

  const activeServices = services.filter((s) => s.status === "ACTIVE").length;
  const totalServices = services.reduce((sum, s) => sum + s.count, 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Server className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>Infrastructure Status</CardTitle>
            <CardDescription>
              Overview of your IT services and infrastructure health
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Services</p>
              <p className="text-2xl font-bold">{totalServices}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-500">Active Services</p>
              <p className="text-2xl font-bold text-green-600">{activeServices}</p>
            </div>
          </div>

          {services.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No services found. Request a service to get started.
            </p>
          ) : (
            <div className="space-y-3">
              {services.map((service, index) => (
                <div
                  key={`${service.service_type}-${service.status}-${index}`}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(service.status)}
                    <div>
                      <p className="font-medium">{formatServiceType(service.service_type)}</p>
                      <p className="text-sm text-gray-500">
                        {service.count} {service.count === 1 ? "service" : "services"}
                      </p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(service.status)}>
                    {service.status.replace("_", " ")}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

