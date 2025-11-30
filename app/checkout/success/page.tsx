"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Loader2 } from "lucide-react";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import Link from "next/link";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get("session_id");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided");
      setLoading(false);
      return;
    }

    // Verify the session was successful
    // In a real app, you might want to verify this with your backend
    setLoading(false);
  }, [sessionId]);

  if (loading) {
    return (
      <MarketingLayout>
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </MarketingLayout>
    );
  }

  if (error) {
    return (
      <MarketingLayout>
        <div className="container mx-auto px-4 py-16 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-600 mb-4">{error}</p>
              <div className="flex gap-4">
                <Button onClick={() => router.push("/packages")}>
                  Back to Packages
                </Button>
                <Button variant="outline" onClick={() => router.push("/dashboard")}>
                  Go to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </MarketingLayout>
    );
  }

  return (
    <MarketingLayout>
      <div className="container mx-auto px-4 py-16 max-w-2xl">
        <Card className="border-green-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            </div>
            <CardTitle className="text-3xl">Payment Successful!</CardTitle>
            <CardDescription className="text-lg">
              Thank you for your purchase
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800">
                Your payment has been processed successfully. You will receive a
                confirmation email shortly with your order details.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">What's next?</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Check your email for order confirmation</li>
                <li>• Access your subscription in the dashboard</li>
                <li>• Start using your new services</li>
              </ul>
            </div>

            <div className="flex gap-4 pt-4">
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full" size="lg">
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/dashboard/billing" className="flex-1">
                <Button variant="outline" className="w-full" size="lg">
                  View Billing
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </MarketingLayout>
  );
}

