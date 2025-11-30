"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Building2, Plane, Ticket, TrendingUp, DollarSign } from "lucide-react";

type AnalyticsData = {
  totalUsers: number;
  newUsersThisMonth: number;
  totalCompanies: number;
  newCompaniesThisMonth: number;
  totalImmigrationCases: number;
  newCasesThisMonth: number;
  totalTickets: number;
  newTicketsThisMonth: number;
  activeSubscriptions: number;
  totalRevenue: number;
  revenueGrowth: number;
};

export function AdminAnalyticsContent() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState("30");

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      // For now, we'll fetch basic stats
      // In a real implementation, you'd have a dedicated analytics API endpoint
      const [usersRes, companiesRes, immigrationRes, ticketsRes, subscriptionsRes] =
        await Promise.all([
          fetch("/api/admin/users"),
          fetch("/api/admin/companies"),
          fetch("/api/admin/immigration"),
          fetch("/api/admin/tickets"),
          fetch("/api/billing/subscriptions"),
        ]);

      const [usersData, companiesData, immigrationData, ticketsData, subscriptionsData] =
        await Promise.all([
          usersRes.json(),
          companiesRes.json(),
          immigrationRes.json(),
          ticketsRes.json(),
          subscriptionsRes.json(),
        ]);

      // Calculate revenue
      const activeSubs = subscriptionsData.subscriptions?.filter(
        (s: any) => s.status === "ACTIVE"
      ) || [];
      const totalRevenue = activeSubs.reduce((sum: number, s: any) => sum + (s.monthly_price || 0), 0);

      setData({
        totalUsers: usersData.pagination?.total || 0,
        newUsersThisMonth: usersData.users?.length || 0, // Simplified
        totalCompanies: companiesData.pagination?.total || 0,
        newCompaniesThisMonth: companiesData.companies?.length || 0, // Simplified
        totalImmigrationCases: immigrationData.pagination?.total || 0,
        newCasesThisMonth: immigrationData.cases?.length || 0, // Simplified
        totalTickets: ticketsData.pagination?.total || 0,
        newTicketsThisMonth: ticketsData.tickets?.length || 0, // Simplified
        activeSubscriptions: activeSubs.length,
        totalRevenue: totalRevenue,
        revenueGrowth: 0, // Would need historical data
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading analytics...</div>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">No data available</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Date Range Selector */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Date Range</CardTitle>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
                <SelectItem value="365">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
      </Card>

      {/* User Growth Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              +{data.newUsersThisMonth} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalCompanies}</div>
            <p className="text-xs text-muted-foreground">
              +{data.newCompaniesThisMonth} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Immigration Cases</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalImmigrationCases}</div>
            <p className="text-xs text-muted-foreground">
              +{data.newCasesThisMonth} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support Tickets</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalTickets}</div>
            <p className="text-xs text-muted-foreground">
              +{data.newTicketsThisMonth} this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Metrics */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.activeSubscriptions}</div>
            <p className="text-xs text-muted-foreground">Monthly recurring subscriptions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${data.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Monthly recurring revenue</p>
          </CardContent>
        </Card>
      </div>

      {/* Additional Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">User Growth Rate</span>
              <span className="text-sm font-medium">
                {data.totalUsers > 0
                  ? ((data.newUsersThisMonth / data.totalUsers) * 100).toFixed(1)
                  : 0}
                %
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Company Formation Rate</span>
              <span className="text-sm font-medium">
                {data.totalCompanies > 0
                  ? ((data.newCompaniesThisMonth / data.totalCompanies) * 100).toFixed(1)
                  : 0}
                %
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average Revenue per User</span>
              <span className="text-sm font-medium">
                $
                {data.totalUsers > 0
                  ? (data.totalRevenue / data.totalUsers).toFixed(2)
                  : "0.00"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

