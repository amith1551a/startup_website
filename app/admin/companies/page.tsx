import { requireRole } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AdminCompaniesList } from "@/components/admin/AdminCompaniesList";

export default async function AdminCompaniesPage() {
  await requireRole(["ADMIN"]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Company Management</h1>
          <p className="text-gray-600 mt-2">Approve and manage all companies</p>
        </div>
        <AdminCompaniesList />
      </div>
    </DashboardLayout>
  );
}

