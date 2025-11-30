"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { MarketingLayout } from "@/components/layout/MarketingLayout";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("packageId");
  const packageName = searchParams.get("packageName");
  
  const [loading, setLoading] = useState(false);
  const [packageData, setPackageData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!packageId && !packageName) {
      setError("No package selected");
      return;
    }

    // Fetch package details by ID or name
    const fetchPackage = async () => {
      try {
        let url = "";
        if (packageId) {
          url = `/api/packages/${packageId}`;
        } else if (packageName) {
          // Fetch all packages and find by name
          const res = await fetch("/api/packages");
          const data = await res.json();
          if (data.packages) {
            const found = data.packages.find((p: any) => 
              p.name.toLowerCase() === packageName.toLowerCase()
            );
            if (found) {
              setPackageData(found);
              return;
            }
          }
          setError("Package not found");
          return;
        }

        const res = await fetch(url);
        const data = await res.json();
        if (data.error) {
          setError(data.error);
        } else {
          setPackageData(data.package);
        }
      } catch (err) {
        console.error("Error fetching package:", err);
        setError("Failed to load package details");
      }
    };

    fetchPackage();
  }, [packageId, packageName]);

  const handleCheckout = async () => {
    if (!packageData?.id) {
      setError("Package ID is required");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ packageId: packageData.id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session");
      }

      // Redirect to Stripe Checkout
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error("Stripe failed to load");
      }

      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: data.sessionId,
      });

      if (stripeError) {
        throw new Error(stripeError.message);
      }
    } catch (err: any) {
      console.error("Checkout error:", err);
      setError(err.message || "An error occurred during checkout");
      setLoading(false);
    }
  };

  if (error && !packageData) {
    return (
      <MarketingLayout>
        <div className="container mx-auto px-4 py-16">
          <Card>
            <CardHeader>
              <CardTitle>Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-600">{error}</p>
              <Button
                onClick={() => router.push("/packages")}
                className="mt-4"
              >
                Back to Packages
              </Button>
            </CardContent>
          </Card>
        </div>
      </MarketingLayout>
    );
  }

  return (
    <MarketingLayout>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">Checkout</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Package Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {packageData ? (
                <>
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold mb-2">
                      {packageData.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {packageData.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold">
                        ${packageData.price}
                      </span>
                      <Badge variant="outline">
                        {packageData.billing_cycle === "ONE_TIME"
                          ? "One-time"
                          : packageData.billing_cycle === "MONTHLY"
                          ? "Monthly"
                          : "Annual"}
                      </Badge>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Total</span>
                      <span className="text-2xl font-bold">
                        ${packageData.price}
                      </span>
                    </div>
                    {packageData.billing_cycle !== "ONE_TIME" && (
                      <p className="text-sm text-gray-500">
                        Billed {packageData.billing_cycle === "MONTHLY" ? "monthly" : "annually"}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
              <CardDescription>
                You will be redirected to Stripe to complete your payment securely
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">
                    Secure payment processing by Stripe
                  </p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• SSL encrypted</li>
                    <li>• PCI compliant</li>
                    <li>• No card data stored on our servers</li>
                  </ul>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={loading || !packageData}
                  className="w-full"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Proceed to Payment"
                  )}
                </Button>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {error}
                  </div>
                )}

                <Button
                  variant="outline"
                  onClick={() => router.push("/packages")}
                  className="w-full"
                >
                  Back to Packages
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MarketingLayout>
  );
}

