import { requireAuth } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ServiceRequestForm } from "@/components/it-services/ServiceRequestForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function NewServicePage() {
  const session = await requireAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/it-services">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Request New IT Service</h1>
            <p className="text-gray-600 mt-1">
              Submit a request for a new IT service or infrastructure
            </p>
          </div>
        </div>

        <ServiceRequestForm />
      </div>
    </DashboardLayout>
  );
}

