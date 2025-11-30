import { requireAuth } from "@/lib/middleware/auth";
import { ITServicesList } from "@/components/it-services/ITServicesList";
import { InfrastructureStatus } from "@/components/it-services/InfrastructureStatus";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function ITServicesPage() {
  const session = await requireAuth();

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">IT Services</h1>
            <p className="text-gray-600 mt-1">
              Manage your IT services and infrastructure
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard/it-services/tickets">
              <Button variant="outline">View Tickets</Button>
            </Link>
            <Link href="/dashboard/it-services/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Request New Service
              </Button>
            </Link>
          </div>
        </div>

        <InfrastructureStatus />
        <ITServicesList />
      </div>
  );
}

