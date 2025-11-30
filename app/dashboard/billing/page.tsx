"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Loader2, CreditCard, Calendar, Download, AlertCircle } from "lucide-react";
import { format } from "date-fns";

interface Subscription {
  id: string;
  status: string;
  start_date: string;
  next_billing_date: string | null;
  package: {
    name: string;
    price: number;
    billing_cycle: string;
  };
}

interface Invoice {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created: number;
  invoice_pdf: string | null;
}

export default function BillingPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [subsRes, invoicesRes] = await Promise.all([
        fetch("/api/billing/subscriptions"),
        fetch("/api/billing/invoices"),
      ]);

      if (subsRes.ok) {
        const subsData = await subsRes.json();
        setSubscriptions(subsData.subscriptions || []);
      }

      if (invoicesRes.ok) {
        const invoicesData = await invoicesRes.json();
        setInvoices(invoicesData.invoices || []);
      }
    } catch (err) {
      console.error("Error fetching billing data:", err);
      setError("Failed to load billing information");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async (subscriptionId: string) => {
    if (!confirm("Are you sure you want to cancel this subscription?")) {
      return;
    }

    try {
      setCancellingId(subscriptionId);
      const response = await fetch(`/api/billing/subscriptions/${subscriptionId}/cancel`, {
        method: "POST",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to cancel subscription");
      }

      // Refresh data
      await fetchData();
      alert("Subscription cancelled successfully");
    } catch (err: any) {
      console.error("Error cancelling subscription:", err);
      alert(err.message || "Failed to cancel subscription");
    } finally {
      setCancellingId(null);
    }
  };

  const handleReactivateSubscription = async (subscriptionId: string) => {
    try {
      const response = await fetch(`/api/billing/subscriptions/${subscriptionId}/reactivate`, {
        method: "POST",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to reactivate subscription");
      }

      await fetchData();
      alert("Subscription reactivated successfully");
    } catch (err: any) {
      console.error("Error reactivating subscription:", err);
      alert(err.message || "Failed to reactivate subscription");
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      ACTIVE: "default",
      CANCELLED: "destructive",
      PAST_DUE: "destructive",
      PAUSED: "secondary",
    };

    return (
      <Badge variant={variants[status] || "outline"}>
        {status.replace("_", " ")}
      </Badge>
    );
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">Billing & Subscriptions</h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <Tabs defaultValue="subscriptions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
            <TabsTrigger value="invoices">Payment History</TabsTrigger>
          </TabsList>

          <TabsContent value="subscriptions" className="space-y-4">
            {subscriptions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-500 mb-4">No active subscriptions</p>
                  <Button onClick={() => window.location.href = "/packages"}>
                    Browse Packages
                  </Button>
                </CardContent>
              </Card>
            ) : (
              subscriptions.map((sub) => (
                <Card key={sub.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{sub.package.name}</CardTitle>
                        <CardDescription>
                          ${sub.package.price} / {sub.package.billing_cycle === "MONTHLY" ? "month" : "year"}
                        </CardDescription>
                      </div>
                      {getStatusBadge(sub.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-500">Start Date</p>
                          <p className="font-medium">
                            {format(new Date(sub.start_date), "MMM dd, yyyy")}
                          </p>
                        </div>
                      </div>
                      {sub.next_billing_date && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">Next Billing</p>
                            <p className="font-medium">
                              {format(new Date(sub.next_billing_date), "MMM dd, yyyy")}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {sub.status === "ACTIVE" && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleCancelSubscription(sub.id)}
                          disabled={cancellingId === sub.id}
                        >
                          {cancellingId === sub.id ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Cancelling...
                            </>
                          ) : (
                            "Cancel Subscription"
                          )}
                        </Button>
                      )}
                      {sub.status === "CANCELLED" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReactivateSubscription(sub.id)}
                        >
                          Reactivate Subscription
                        </Button>
                      )}
                      {sub.status === "PAST_DUE" && (
                        <div className="flex items-center gap-2 text-amber-600">
                          <AlertCircle className="h-4 w-4" />
                          <span className="text-sm">Payment failed. Please update your payment method.</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="invoices" className="space-y-4">
            {invoices.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-gray-500">No invoices found</p>
                </CardContent>
              </Card>
            ) : (
              invoices.map((invoice) => (
                <Card key={invoice.id}>
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CreditCard className="h-8 w-8 text-gray-400" />
                        <div>
                          <p className="font-medium">
                            ${(invoice.amount / 100).toFixed(2)} {invoice.currency.toUpperCase()}
                          </p>
                          <p className="text-sm text-gray-500">
                            {format(new Date(invoice.created * 1000), "MMM dd, yyyy")}
                          </p>
                        </div>
                        <Badge variant={invoice.status === "paid" ? "default" : "secondary"}>
                          {invoice.status}
                        </Badge>
                      </div>
                      {invoice.invoice_pdf && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(invoice.invoice_pdf, "_blank")}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

