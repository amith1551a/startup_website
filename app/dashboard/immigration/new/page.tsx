"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VisaApplicationWizard } from "@/components/immigration/VisaApplicationWizard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewVisaApplicationPage() {
  const router = useRouter();

  const handleSuccess = (caseId: string) => {
    router.push(`/dashboard/immigration/${caseId}`);
  };

  const handleCancel = () => {
    router.push("/dashboard/immigration");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/immigration">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Start Visa Application</h1>
            <p className="text-gray-600 mt-1">
              Complete the form below to begin your US visa application process
            </p>
          </div>
        </div>

        <VisaApplicationWizard onSuccess={handleSuccess} onCancel={handleCancel} />
      </div>
    </DashboardLayout>
  );
}

