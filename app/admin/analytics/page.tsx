import { requireRole } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, Plane, Ticket, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AdminAnalyticsContent } from "@/components/admin/AdminAnalyticsContent";

export default async function AdminAnalyticsPage() {
  await requireRole(["ADMIN"]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-2">Platform metrics and insights</p>
        </div>
        <AdminAnalyticsContent />
      </div>
    </DashboardLayout>
  );
}

