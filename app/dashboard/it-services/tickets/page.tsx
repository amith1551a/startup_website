import { requireAuth } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TicketList } from "@/components/it-services/TicketList";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function TicketsPage() {
  const session = await requireAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Support Tickets</h1>
            <p className="text-gray-600 mt-1">
              Manage your support tickets and get help when you need it
            </p>
          </div>
          <Link href="/dashboard/it-services/tickets/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create New Ticket
            </Button>
          </Link>
        </div>

        <TicketList />
      </div>
    </DashboardLayout>
  );
}

