import { requireRole } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, Plane, Ticket, TrendingUp, DollarSign, Activity } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const session = await requireRole(["ADMIN"]);
  const supabase = await createClient();

  // Fetch platform statistics
  const [
    usersResult,
    companiesResult,
    immigrationResult,
    ticketsResult,
    subscriptionsResult,
    recentActivityResult,
  ] = await Promise.all([
    supabase.from("users").select("id", { count: "exact" }),
    supabase.from("companies").select("id", { count: "exact" }),
    supabase.from("immigration_cases").select("id", { count: "exact" }),
    supabase.from("support_tickets").select("id", { count: "exact" }),
    supabase
      .from("subscriptions")
      .select("id, monthly_price", { count: "exact" })
      .eq("status", "ACTIVE"),
    supabase
      .from("companies")
      .select("id, name, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  // Calculate total revenue (sum of active subscriptions)
  const totalRevenue =
    subscriptionsResult.data?.reduce((sum, sub) => sum + (sub.monthly_price || 0), 0) || 0;

  const stats = {
    totalUsers: usersResult.count || 0,
    totalCompanies: companiesResult.count || 0,
    totalImmigrationCases: immigrationResult.count || 0,
    totalTickets: ticketsResult.count || 0,
    activeSubscriptions: subscriptionsResult.count || 0,
    totalRevenue: totalRevenue,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Platform overview and statistics</p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">Registered users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Companies</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCompanies}</div>
              <p className="text-xs text-muted-foreground">Total companies</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Immigration Cases</CardTitle>
              <Plane className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalImmigrationCases}</div>
              <p className="text-xs text-muted-foreground">Active cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Support Tickets</CardTitle>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTickets}</div>
              <p className="text-xs text-muted-foreground">Total tickets</p>
            </CardContent>
          </Card>
        </div>

        {/* Revenue & Subscriptions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeSubscriptions}</div>
              <p className="text-xs text-muted-foreground">Monthly recurring revenue</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Monthly recurring</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary-600" />
              <CardTitle>Recent Company Formations</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {recentActivityResult.data && recentActivityResult.data.length > 0 ? (
              <div className="space-y-3">
                {recentActivityResult.data.map((company) => (
                  <div
                    key={company.id}
                    className="flex items-center justify-between p-3 rounded-lg border"
                  >
                    <div>
                      <p className="font-medium text-sm">{company.name}</p>
                      <p className="text-xs text-gray-600">
                        {new Date(company.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-2 py-1 text-xs rounded-full bg-primary-100 text-primary-700">
                      {company.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No recent activity</p>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/admin/users">
            <Card className="cursor-pointer hover:bg-accent transition-colors">
              <CardHeader>
                <CardTitle className="text-sm">Manage Users</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">View and manage all users</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/companies">
            <Card className="cursor-pointer hover:bg-accent transition-colors">
              <CardHeader>
                <CardTitle className="text-sm">Manage Companies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Approve and manage companies</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/immigration">
            <Card className="cursor-pointer hover:bg-accent transition-colors">
              <CardHeader>
                <CardTitle className="text-sm">Manage Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Assign and manage immigration cases</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/tickets">
            <Card className="cursor-pointer hover:bg-accent transition-colors">
              <CardHeader>
                <CardTitle className="text-sm">Manage Tickets</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Assign and manage support tickets</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

