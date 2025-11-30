import { requireAuth } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TicketForm } from "@/components/it-services/TicketForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function NewTicketPage() {
  const session = await requireAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/it-services/tickets">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Create Support Ticket</h1>
            <p className="text-gray-600 mt-1">
              Submit a support ticket for assistance
            </p>
          </div>
        </div>

        <TicketForm />
      </div>
    </DashboardLayout>
  );
}

