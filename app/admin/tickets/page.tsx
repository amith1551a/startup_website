import { requireRole } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AdminTicketsList } from "@/components/admin/AdminTicketsList";

export default async function AdminTicketsPage() {
  await requireRole(["ADMIN", "IT_ADMIN"]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Support Ticket Management</h1>
          <p className="text-gray-600 mt-2">Assign and manage all support tickets</p>
        </div>
        <AdminTicketsList />
      </div>
    </DashboardLayout>
  );
}

