"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { loadStripe } from "@stripe/stripe-js";
import { Check, CreditCard, Building2, Users, Package, FileText } from "lucide-react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

const PACKAGE_PRICES: Record<string, number> = {
  STARTER: 297,
  SILVER_COMPLIANCE: 497,
  GOLD_STANDARDS: 797,
};

const ADD_ON_PRICES: Record<string, number> = {
  bank_account: 100,
  boi_filing: 50,
  operating_agreement_custom: 75,
  trademark_search: 150,
};

export default function ReviewPaymentPage() {
  const router = useRouter();
  const { formationData, submitFormation, goToPreviousStep } = useFormation();
  const [loading, setLoading] = useState(false);
  const [certifications, setCertifications] = useState([false, false, false, false]);

  const basePrice = formationData.selectedPackage
    ? PACKAGE_PRICES[formationData.selectedPackage] || 0
    : 0;
  const addOnsPrice = (formationData.addOns || []).reduce(
    (sum, id) => sum + (ADD_ON_PRICES[id] || 0),
    0
  );
  const stateFilingFee = 50; // Placeholder - should be calculated based on state
  const totalAmount = basePrice + addOnsPrice + stateFilingFee;

  const handlePayment = async () => {
    if (!certifications.every((c) => c)) {
      alert("Please accept all certifications");
      return;
    }

    setLoading(true);
    try {
      const formationId = await submitFormation();

      // Create payment intent
      const response = await fetch("/api/formation/payment/create-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formationId,
          amount: totalAmount * 100, // Convert to cents
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create payment");
      }

      const { clientSecret } = await response.json();
      const stripe = await stripePromise;

      if (!stripe) {
        throw new Error("Stripe failed to load");
      }

      // Redirect to Stripe Checkout or use Payment Element
      const { error } = await stripe.redirectToCheckout({
        sessionId: clientSecret, // This should be a checkout session ID
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert(error instanceof Error ? error.message : "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Review & Payment
        </h2>
        <p className="text-gray-600">
          Review your information and complete payment
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left Column - Order Review */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="h-4 w-4 text-gray-600" />
                  <span className="font-semibold">Entity Type</span>
                </div>
                <p className="text-sm text-gray-600 ml-6">
                  {formationData.entityType?.replace("_", "-")}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="h-4 w-4 text-gray-600" />
                  <span className="font-semibold">State</span>
                </div>
                <p className="text-sm text-gray-600 ml-6">
                  {formationData.stateOfFormation}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="h-4 w-4 text-gray-600" />
                  <span className="font-semibold">Company Name</span>
                </div>
                <p className="text-sm text-gray-600 ml-6">
                  {formationData.companyName || "TBD"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-gray-600" />
                  <span className="font-semibold">Members</span>
                </div>
                <p className="text-sm text-gray-600 ml-6">
                  {formationData.members?.length || 0} member(s)
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Package className="h-4 w-4 text-gray-600" />
                  <span className="font-semibold">Package</span>
                </div>
                <p className="text-sm text-gray-600 ml-6">
                  {formationData.selectedPackage?.replace("_", " ")}
                </p>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Package</span>
                  <span>${basePrice}</span>
                </div>
                {addOnsPrice > 0 && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Add-ons</span>
                    <span>${addOnsPrice}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>State Filing Fee</span>
                  <span>${stateFilingFee}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total</span>
                  <span>${totalAmount}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Payment Form */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="billing@example.com"
                  defaultValue={formationData.billingEmail}
                />
              </div>

              <div>
                <Label>Payment Method</Label>
                <div className="mt-2 p-4 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-gray-600" />
                    <span className="text-sm">Credit/Debit Card</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Payment will be processed securely through Stripe
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={certifications[0]}
                    onCheckedChange={(checked) =>
                      setCertifications([checked as boolean, certifications[1], certifications[2], certifications[3]])
                    }
                  />
                  <Label className="text-sm">
                    I certify that all information provided is accurate
                  </Label>
                </div>
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={certifications[1]}
                    onCheckedChange={(checked) =>
                      setCertifications([certifications[0], checked as boolean, certifications[2], certifications[3]])
                    }
                  />
                  <Label className="text-sm">
                    I authorize the filing of formation documents
                  </Label>
                </div>
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={certifications[2]}
                    onCheckedChange={(checked) =>
                      setCertifications([certifications[0], certifications[1], checked as boolean, certifications[3]])
                    }
                  />
                  <Label className="text-sm">
                    I agree to the payment terms and refund policy
                  </Label>
                </div>
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={certifications[3]}
                    onCheckedChange={(checked) =>
                      setCertifications([certifications[0], certifications[1], certifications[2], checked as boolean])
                    }
                  />
                  <Label className="text-sm">
                    I agree to receive email communications
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => {
            goToPreviousStep();
            router.push("/formation/agreements");
          }}
        >
          Back
        </Button>
        <Button
          onClick={handlePayment}
          disabled={loading || !certifications.every((c) => c)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {loading ? "Processing..." : `Complete Formation & Pay $${totalAmount}`}
        </Button>
      </div>
    </div>
  );
}

