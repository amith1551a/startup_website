"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DocumentChecklist } from "./DocumentChecklist";
import { TimelineView } from "./TimelineView";
import { AttorneyChat } from "./AttorneyChat";
import {
  FileText,
  Calendar,
  User,
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

type ImmigrationCase = {
  id: string;
  visa_type: "E2" | "L1" | "O1" | "EB5" | "H1B" | "GREEN_CARD";
  status: "CONSULTATION" | "DOCUMENT_COLLECTION" | "PREPARATION" | "REVIEW" | "FILED" | "INTERVIEW_SCHEDULED" | "APPROVED" | "DENIED";
  progress: number;
  attorney_id?: string;
  next_deadline?: string;
  attorney?: {
    id: string;
    name: string;
    email: string;
  };
  created_at: string;
  updated_at: string;
};

interface CaseDetailsProps {
  caseData: ImmigrationCase;
}

export function CaseDetails({ caseData }: CaseDetailsProps) {
  const router = useRouter();
  const [caseInfo, setCaseInfo] = useState<ImmigrationCase>(caseData);

  useEffect(() => {
    // Refresh case data periodically
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/immigration/${caseData.id}`);
        if (response.ok) {
          const data = await response.json();
          setCaseInfo(data.case);
        }
      } catch (error) {
        console.error("Error refreshing case data:", error);
      }
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [caseData.id]);

  const getStatusColor = (status: ImmigrationCase["status"]) => {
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

  const getStatusIcon = (status: ImmigrationCase["status"]) => {
    switch (status) {
      case "CONSULTATION":
      case "DOCUMENT_COLLECTION":
      case "PREPARATION":
        return <Clock className="h-4 w-4" />;
      case "REVIEW":
      case "FILED":
      case "INTERVIEW_SCHEDULED":
        return <AlertCircle className="h-4 w-4" />;
      case "APPROVED":
        return <CheckCircle className="h-4 w-4" />;
      case "DENIED":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const formatVisaType = (type: ImmigrationCase["visa_type"]) => {
    switch (type) {
      case "E2":
        return "E-2 Investor Visa";
      case "L1":
        return "L-1 Intracompany Transfer";
      case "O1":
        return "O-1 Extraordinary Ability";
      case "EB5":
        return "EB-5 Investor";
      case "H1B":
        return "H-1B Specialty Occupation";
      case "GREEN_CARD":
        return "Green Card (Permanent Residence)";
      default:
        return type;
    }
  };

  const formatStatus = (status: ImmigrationCase["status"]) => {
    return status.replace(/_/g, " ");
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
          <Link href="/dashboard/immigration">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{formatVisaType(caseInfo.visa_type)}</h1>
            <p className="text-gray-600 mt-1">
              Case #{caseInfo.id.slice(0, 8)}
            </p>
          </div>
        </div>
        <Badge className={getStatusColor(caseInfo.status)}>
          <span className="flex items-center gap-2">
            {getStatusIcon(caseInfo.status)}
            {formatStatus(caseInfo.status)}
          </span>
        </Badge>
      </div>

      {/* Progress Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>Application Progress</CardTitle>
          <CardDescription>Current status of your visa application</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{caseInfo.progress}%</span>
              </div>
              <Progress value={caseInfo.progress} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Case Information */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Case Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Visa Type</p>
                  <p className="text-base">{formatVisaType(caseInfo.visa_type)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Status</p>
                  <Badge className={getStatusColor(caseInfo.status)}>
                    {formatStatus(caseInfo.status)}
                  </Badge>
                </div>
                {caseInfo.attorney && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Assigned Attorney</p>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <p className="text-base">{caseInfo.attorney.name}</p>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{caseInfo.attorney.email}</p>
                  </div>
                )}
                {caseInfo.next_deadline && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Next Deadline</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <p className="text-base">{formatDate(caseInfo.next_deadline)}</p>
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Created</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p className="text-base">{formatDate(caseInfo.created_at)}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Last Updated</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p className="text-base">{formatDate(caseInfo.updated_at)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <DocumentChecklist caseId={caseInfo.id} visaType={caseInfo.visa_type} />
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <TimelineView caseId={caseInfo.id} />
        </TabsContent>

        <TabsContent value="messages" className="space-y-4">
          <AttorneyChat caseId={caseInfo.id} attorneyId={caseInfo.attorney_id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

