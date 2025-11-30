import { requireRole } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AdminUsersList } from "@/components/admin/AdminUsersList";

export default async function AdminUsersPage() {
  await requireRole(["ADMIN"]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-gray-600 mt-2">Manage all platform users</p>
        </div>
        <AdminUsersList />
      </div>
    </DashboardLayout>
  );
}

