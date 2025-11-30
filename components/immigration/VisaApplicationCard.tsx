"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type VisaApplication = {
  id: string;
  visa_type: "E2" | "L1" | "O1" | "EB5" | "H1B" | "GREEN_CARD";
  status: "CONSULTATION" | "DOCUMENT_COLLECTION" | "PREPARATION" | "REVIEW" | "FILED" | "INTERVIEW_SCHEDULED" | "APPROVED" | "DENIED";
  progress: number;
  next_deadline?: string;
  attorney?: {
    id: string;
    name: string;
    email: string;
  };
  created_at: string;
};

interface VisaApplicationCardProps {
  application: VisaApplication;
}

export function VisaApplicationCard({ application }: VisaApplicationCardProps) {
  const router = useRouter();

  const getStatusColor = (status: VisaApplication["status"]) => {
    switch (status) {
      case "CONSULTATION":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "DOCUMENT_COLLECTION":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "PREPARATION":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "REVIEW":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "FILED":
        return "bg-indigo-100 text-indigo-800 border-indigo-200";
      case "INTERVIEW_SCHEDULED":
        return "bg-pink-100 text-pink-800 border-pink-200";
      case "APPROVED":
        return "bg-green-100 text-green-800 border-green-200";
      case "DENIED":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatVisaType = (type: VisaApplication["visa_type"]) => {
    switch (type) {
      case "E2":
        return "E-2 Investor";
      case "L1":
        return "L-1 Transfer";
      case "O1":
        return "O-1 Extraordinary";
      case "EB5":
        return "EB-5 Investor";
      case "H1B":
        return "H-1B Specialty";
      case "GREEN_CARD":
        return "Green Card";
      default:
        return type;
    }
  };

  const formatStatus = (status: VisaApplication["status"]) => {
    return status.replace(/_/g, " ");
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
      onClick={() => router.push(`/dashboard/immigration/${application.id}`)}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg">{formatVisaType(application.visa_type)}</CardTitle>
              <CardDescription className="mt-1">
                Case #{application.id.slice(0, 8)}
              </CardDescription>
            </div>
          </div>
          <Badge className={getStatusColor(application.status)}>
            {formatStatus(application.status)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">{application.progress}%</span>
          </div>

          {application.attorney && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="h-4 w-4" />
              <span>Attorney: {application.attorney.name}</span>
            </div>
          )}

          {application.next_deadline && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Next deadline: {formatDate(application.next_deadline)}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>Created: {formatDate(application.created_at)}</span>
          </div>

          <Button
            variant="ghost"
            className="w-full mt-4"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/immigration/${application.id}`);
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

