"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DocumentsList } from "./DocumentsList";
import {
  Building2,
  MapPin,
  Calendar,
  FileText,
  ArrowLeft,
  Edit,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

type Company = {
  id: string;
  name: string;
  type: "LLC" | "C_CORP" | "S_CORP";
  state: string;
  status: "PENDING" | "IN_PROGRESS" | "ACTIVE" | "DISSOLVED";
  ein?: string;
  formation_date?: string;
  registered_agent?: string;
  address?: string;
  created_at: string;
  updated_at: string;
};

interface CompanyDetailsProps {
  company: Company;
}

export function CompanyDetails({ company }: CompanyDetailsProps) {
  const router = useRouter();
  const [companyData, setCompanyData] = useState<Company>(company);

  useEffect(() => {
    // Refresh company data periodically
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/companies/${company.id}`);
        if (response.ok) {
          const data = await response.json();
          setCompanyData(data.company);
        }
      } catch (error) {
        console.error("Error refreshing company data:", error);
      }
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [company.id]);

  const getStatusColor = (status: Company["status"]) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "ACTIVE":
        return "bg-green-100 text-green-800 border-green-200";
      case "DISSOLVED":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: Company["status"]) => {
    switch (status) {
      case "PENDING":
        return <Clock className="h-4 w-4" />;
      case "IN_PROGRESS":
        return <AlertCircle className="h-4 w-4" />;
      case "ACTIVE":
        return <CheckCircle className="h-4 w-4" />;
      case "DISSOLVED":
        return <FileText className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const formatCompanyType = (type: Company["type"]) => {
    switch (type) {
      case "LLC":
        return "Limited Liability Company (LLC)";
      case "C_CORP":
        return "C Corporation";
      case "S_CORP":
        return "S Corporation";
      default:
        return type;
    }
  };

  const getProgressPercentage = () => {
    switch (companyData.status) {
      case "PENDING":
        return 25;
      case "IN_PROGRESS":
        return 60;
      case "ACTIVE":
        return 100;
      case "DISSOLVED":
        return 0;
      default:
        return 0;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/companies">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{companyData.name}</h1>
            <p className="text-gray-600 mt-1">
              {formatCompanyType(companyData.type)} • {companyData.state}
            </p>
          </div>
        </div>
        <Badge className={getStatusColor(companyData.status)}>
          <span className="flex items-center gap-2">
            {getStatusIcon(companyData.status)}
            {companyData.status.replace("_", " ")}
          </span>
        </Badge>
      </div>

      {/* Progress Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>Formation Progress</CardTitle>
          <CardDescription>Current status of your company formation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{getProgressPercentage()}%</span>
              </div>
              <Progress value={getProgressPercentage()} />
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className={`text-center p-3 rounded-lg ${
                companyData.status !== "PENDING" ? "bg-green-50" : "bg-gray-50"
              }`}>
                <CheckCircle className={`h-6 w-6 mx-auto mb-2 ${
                  companyData.status !== "PENDING" ? "text-green-600" : "text-gray-400"
                }`} />
                <p className="text-xs font-medium">Application Submitted</p>
              </div>
              <div className={`text-center p-3 rounded-lg ${
                companyData.status === "IN_PROGRESS" || companyData.status === "ACTIVE" ? "bg-green-50" : "bg-gray-50"
              }`}>
                <CheckCircle className={`h-6 w-6 mx-auto mb-2 ${
                  companyData.status === "IN_PROGRESS" || companyData.status === "ACTIVE" ? "text-green-600" : "text-gray-400"
                }`} />
                <p className="text-xs font-medium">Under Review</p>
              </div>
              <div className={`text-center p-3 rounded-lg ${
                companyData.status === "ACTIVE" ? "bg-green-50" : "bg-gray-50"
              }`}>
                <CheckCircle className={`h-6 w-6 mx-auto mb-2 ${
                  companyData.status === "ACTIVE" ? "text-green-600" : "text-gray-400"
                }`} />
                <p className="text-xs font-medium">Formation Complete</p>
              </div>
              <div className={`text-center p-3 rounded-lg ${
                companyData.status === "ACTIVE" ? "bg-green-50" : "bg-gray-50"
              }`}>
                <CheckCircle className={`h-6 w-6 mx-auto mb-2 ${
                  companyData.status === "ACTIVE" ? "text-green-600" : "text-gray-400"
                }`} />
                <p className="text-xs font-medium">Active</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Information */}
      <Tabs defaultValue="details" className="space-y-4">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Company Information</CardTitle>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Company Name</p>
                  <p className="text-base">{companyData.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Company Type</p>
                  <p className="text-base">{formatCompanyType(companyData.type)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">State</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <p className="text-base">{companyData.state}</p>
                  </div>
                </div>
                {companyData.ein && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">EIN</p>
                    <p className="text-base">{companyData.ein}</p>
                  </div>
                )}
                {companyData.registered_agent && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Registered Agent</p>
                    <p className="text-base">{companyData.registered_agent}</p>
                  </div>
                )}
                {companyData.address && (
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium text-gray-500 mb-1">Business Address</p>
                    <p className="text-base">{companyData.address}</p>
                  </div>
                )}
                {companyData.formation_date && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Formation Date</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <p className="text-base">{formatDate(companyData.formation_date)}</p>
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Created</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p className="text-base">{formatDate(companyData.created_at)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <DocumentsList companyId={companyData.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

