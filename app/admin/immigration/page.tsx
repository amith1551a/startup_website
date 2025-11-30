import { requireRole } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AdminImmigrationList } from "@/components/admin/AdminImmigrationList";

export default async function AdminImmigrationPage() {
  await requireRole(["ADMIN"]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Immigration Case Management</h1>
          <p className="text-gray-600 mt-2">Assign and manage all immigration cases</p>
        </div>
        <AdminImmigrationList />
      </div>
    </DashboardLayout>
  );
}

