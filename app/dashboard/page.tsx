import { requireAuth } from "@/lib/middleware/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { Building2, Plane, Server, FileText, AlertCircle, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const session = await requireAuth();
  const supabase = await createClient();

  // Fetch stats from database
  const [companiesResult, immigrationResult, itServicesResult, documentsResult] = await Promise.all([
    supabase.from("companies").select("id", { count: "exact" }).eq("user_id", (session.user as any).id),
    supabase.from("immigration_cases").select("id", { count: "exact" }).eq("user_id", (session.user as any).id),
    supabase.from("it_services").select("id", { count: "exact" }).eq("user_id", (session.user as any).id),
    supabase.from("documents").select("id", { count: "exact" }),
  ]);

  const stats = {
    companies: companiesResult.count || 0,
    immigration: immigrationResult.count || 0,
    itServices: itServicesResult.count || 0,
    documents: documentsResult.count || 0,
  };

  // Fetch upcoming deadlines (immigration cases with next_deadline)
  const { data: upcomingDeadlines } = await supabase
    .from("immigration_cases")
    .select("id, visa_type, next_deadline")
    .eq("user_id", (session.user as any).id)
    .not("next_deadline", "is", null)
    .order("next_deadline", { ascending: true })
    .limit(3);

  return (
    <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, {session.user?.name || "User"}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's an overview of your account and services
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Companies</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.companies}</div>
              <p className="text-xs text-muted-foreground">
                {stats.companies === 0 ? "No companies yet" : `${stats.companies} active`}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Immigration Cases</CardTitle>
              <Plane className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.immigration}</div>
              <p className="text-xs text-muted-foreground">
                {stats.immigration === 0 ? "No active cases" : `${stats.immigration} cases`}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">IT Services</CardTitle>
              <Server className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.itServices}</div>
              <p className="text-xs text-muted-foreground">
                {stats.itServices === 0 ? "No active services" : `${stats.itServices} services`}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Documents</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.documents}</div>
              <p className="text-xs text-muted-foreground">
                {stats.documents === 0 ? "No documents uploaded" : `${stats.documents} documents`}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Deadlines */}
        {upcomingDeadlines && upcomingDeadlines.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-warning-500" />
                <CardTitle>Upcoming Deadlines</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <div
                    key={deadline.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-warning-200 bg-warning-50"
                  >
                    <div>
                      <p className="font-medium text-sm">{deadline.visa_type} Application</p>
                      <p className="text-xs text-gray-600">
                        {deadline.next_deadline
                          ? new Date(deadline.next_deadline).toLocaleDateString()
                          : "No deadline set"}
                      </p>
                    </div>
                    <Calendar className="h-4 w-4 text-warning-600" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <QuickActions />

        {/* Recent Activity */}
        <ActivityFeed />
      </div>
  );
}

