"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { VisaApplicationCard } from "./VisaApplicationCard";
import { Search, Filter, Plus } from "lucide-react";
import Link from "next/link";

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

type CaseStatus = "CONSULTATION" | "DOCUMENT_COLLECTION" | "PREPARATION" | "REVIEW" | "FILED" | "INTERVIEW_SCHEDULED" | "APPROVED" | "DENIED" | "ALL";
type VisaType = "E2" | "L1" | "O1" | "EB5" | "H1B" | "GREEN_CARD" | "ALL";

export function ImmigrationCasesList() {
  const router = useRouter();
  const [cases, setCases] = useState<VisaApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<CaseStatus>("ALL");
  const [visaTypeFilter, setVisaTypeFilter] = useState<VisaType>("ALL");

  useEffect(() => {
    fetchCases();
  }, [statusFilter, visaTypeFilter]);

  const fetchCases = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") {
        params.append("status", statusFilter);
      }
      if (visaTypeFilter !== "ALL") {
        params.append("visa_type", visaTypeFilter);
      }

      const response = await fetch(`/api/immigration?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch immigration cases");
      }

      const data = await response.json();
      setCases(data.cases || []);
    } catch (error) {
      console.error("Error fetching immigration cases:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading immigration cases...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Cases</CardTitle>
          <CardDescription>Filter your immigration cases by status and visa type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as CaseStatus)}
            >
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Statuses</SelectItem>
                <SelectItem value="CONSULTATION">Consultation</SelectItem>
                <SelectItem value="DOCUMENT_COLLECTION">Document Collection</SelectItem>
                <SelectItem value="PREPARATION">Preparation</SelectItem>
                <SelectItem value="REVIEW">Review</SelectItem>
                <SelectItem value="FILED">Filed</SelectItem>
                <SelectItem value="INTERVIEW_SCHEDULED">Interview Scheduled</SelectItem>
                <SelectItem value="APPROVED">Approved</SelectItem>
                <SelectItem value="DENIED">Denied</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={visaTypeFilter}
              onValueChange={(value) => setVisaTypeFilter(value as VisaType)}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by visa type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Visa Types</SelectItem>
                <SelectItem value="E2">E-2 Investor</SelectItem>
                <SelectItem value="L1">L-1 Transfer</SelectItem>
                <SelectItem value="O1">O-1 Extraordinary</SelectItem>
                <SelectItem value="EB5">EB-5 Investor</SelectItem>
                <SelectItem value="H1B">H-1B Specialty</SelectItem>
                <SelectItem value="GREEN_CARD">Green Card</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Cases List */}
      {cases.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <p className="text-gray-500">
                {statusFilter !== "ALL" || visaTypeFilter !== "ALL"
                  ? "No cases found matching your filters"
                  : "You haven't started any visa applications yet"}
              </p>
              {statusFilter === "ALL" && visaTypeFilter === "ALL" && (
                <Link href="/dashboard/immigration/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Start Your First Application
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((caseItem) => (
            <VisaApplicationCard key={caseItem.id} application={caseItem} />
          ))}
        </div>
      )}
    </div>
  );
}

