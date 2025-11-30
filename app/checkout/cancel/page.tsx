"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { XCircle } from "lucide-react";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <MarketingLayout>
      <div className="container mx-auto px-4 py-16 max-w-2xl">
        <Card className="border-orange-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <XCircle className="h-16 w-16 text-orange-600" />
            </div>
            <CardTitle className="text-3xl">Payment Cancelled</CardTitle>
            <CardDescription className="text-lg">
              Your payment was not completed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-orange-800">
                You cancelled the payment process. No charges were made to your
                account.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Need help?</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Contact our support team if you experienced any issues</li>
                <li>• Review our pricing packages</li>
                <li>• Book a consultation to discuss your needs</li>
              </ul>
            </div>

            <div className="flex gap-4 pt-4">
              <Link href="/packages" className="flex-1">
                <Button className="w-full" size="lg">
                  Back to Packages
                </Button>
              </Link>
              <Link href="/contact" className="flex-1">
                <Button variant="outline" className="w-full" size="lg">
                  Contact Support
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </MarketingLayout>
  );
}

