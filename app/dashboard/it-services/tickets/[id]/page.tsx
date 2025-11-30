import { requireAuth } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TicketDetails } from "@/components/it-services/TicketDetails";

export default async function TicketDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await requireAuth();

  return (
    <DashboardLayout>
      <TicketDetails ticketId={params.id} />
    </DashboardLayout>
  );
}

