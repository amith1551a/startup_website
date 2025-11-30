"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ServiceCard } from "./ServiceCard";
import { Plus, Filter } from "lucide-react";
import Link from "next/link";

type ITService = {
  id: string;
  service_type: string;
  status: "REQUESTED" | "SETUP_IN_PROGRESS" | "ACTIVE" | "SUSPENDED" | "CANCELLED";
  monthly_cost: number;
  setup_date?: string;
  created_at: string;
};

type ServiceStatus = "REQUESTED" | "SETUP_IN_PROGRESS" | "ACTIVE" | "SUSPENDED" | "CANCELLED" | "ALL";

export function ITServicesList() {
  const [services, setServices] = useState<ITService[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<ServiceStatus>("ALL");
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>("ALL");

  useEffect(() => {
    fetchServices();
  }, [statusFilter, serviceTypeFilter]);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") {
        params.append("status", statusFilter);
      }
      if (serviceTypeFilter !== "ALL") {
        params.append("service_type", serviceTypeFilter);
      }

      const response = await fetch(`/api/it-services?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch IT services");
      }

      const data = await response.json();
      setServices(data.services || []);
    } catch (error) {
      console.error("Error fetching IT services:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading IT services...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Services</CardTitle>
          <CardDescription>Filter your IT services by status or type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as ServiceStatus)}
            >
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Statuses</SelectItem>
                <SelectItem value="REQUESTED">Requested</SelectItem>
                <SelectItem value="SETUP_IN_PROGRESS">Setup In Progress</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={serviceTypeFilter}
              onValueChange={(value) => setServiceTypeFilter(value)}
            >
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Types</SelectItem>
                <SelectItem value="CLOUD_AWS">AWS Cloud</SelectItem>
                <SelectItem value="CLOUD_AZURE">Azure Cloud</SelectItem>
                <SelectItem value="CLOUD_GCP">GCP Cloud</SelectItem>
                <SelectItem value="GOOGLE_WORKSPACE">Google Workspace</SelectItem>
                <SelectItem value="MICROSOFT_365">Microsoft 365</SelectItem>
                <SelectItem value="CYBERSECURITY">Cybersecurity</SelectItem>
                <SelectItem value="VPN">VPN</SelectItem>
                <SelectItem value="BACKUP">Backup</SelectItem>
                <SelectItem value="MONITORING">Monitoring</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Services List */}
      {services.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <p className="text-gray-500">
                {statusFilter !== "ALL" || serviceTypeFilter !== "ALL"
                  ? "No services found matching your filters"
                  : "You haven't requested any IT services yet"}
              </p>
              {statusFilter === "ALL" && serviceTypeFilter === "ALL" && (
                <Link href="/dashboard/it-services/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Request Your First Service
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

