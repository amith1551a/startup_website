"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Company = {
  id: string;
  name: string;
  type: "LLC" | "C_CORP" | "S_CORP";
  state: string;
  status: "PENDING" | "IN_PROGRESS" | "ACTIVE" | "DISSOLVED";
  ein?: string;
  formation_date?: string;
  created_at: string;
};

interface CompanyCardProps {
  company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
  const router = useRouter();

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

  const formatCompanyType = (type: Company["type"]) => {
    switch (type) {
      case "LLC":
        return "LLC";
      case "C_CORP":
        return "C Corp";
      case "S_CORP":
        return "S Corp";
      default:
        return type;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card
      className="hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => router.push(`/dashboard/companies/${company.id}`)}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg">{company.name}</CardTitle>
              <CardDescription className="mt-1">
                {formatCompanyType(company.type)}
              </CardDescription>
            </div>
          </div>
          <Badge className={getStatusColor(company.status)}>
            {company.status.replace("_", " ")}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{company.state}</span>
          </div>

          {company.ein && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">EIN:</span>
              <span>{company.ein}</span>
            </div>
          )}

          {company.formation_date && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Formed: {formatDate(company.formation_date)}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>Created: {formatDate(company.created_at)}</span>
          </div>

          <Button
            variant="ghost"
            className="w-full mt-4"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/companies/${company.id}`);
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

