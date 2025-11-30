import { requireAuth } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ServiceDetails } from "@/components/it-services/ServiceDetails";

export default async function ServiceDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await requireAuth();

  return (
    <DashboardLayout>
      <ServiceDetails serviceId={params.id} />
    </DashboardLayout>
  );
}

