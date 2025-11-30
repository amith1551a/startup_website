import { Metadata } from "next";
import { FormationProvider } from "@/contexts/FormationContext";
import { FormationProgressBar } from "@/components/formation/ProgressBar";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Company Formation | Dashboard",
  description: "Form your US business entity step by step",
};

export default function FormationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FormationProvider>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/companies">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Company Formation
            </h1>
            <p className="text-gray-600 mt-1">
              Complete the steps below to form your business entity
            </p>
          </div>
        </div>
        
        <FormationProgressBar />
        
        <div className="mt-8">{children}</div>
      </div>
    </FormationProvider>
  );
}

