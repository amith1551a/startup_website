"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Download, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const [formationData, setFormationData] = useState<any>(null);

  useEffect(() => {
    // Fetch formation details
    const fetchFormation = async () => {
      try {
        const response = await fetch(`/api/formation/${orderId}`);
        if (response.ok) {
          const data = await response.json();
          setFormationData(data.formation);
        }
      } catch (error) {
        console.error("Error fetching formation:", error);
      }
    };

    if (orderId) {
      fetchFormation();
    }
  }, [orderId]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-green-100 p-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-3xl mb-2">Formation Submitted Successfully!</CardTitle>
            <CardDescription className="text-lg">
              Your company formation order has been received
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Order Number</p>
              <p className="text-2xl font-bold text-blue-600">{orderId}</p>
            </div>

            <div className="text-left space-y-4">
              <h3 className="font-semibold text-lg">What happens next?</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Confirmation Email</p>
                    <p className="text-sm text-gray-600">You'll receive a confirmation email shortly with order details</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Document Filing</p>
                    <p className="text-sm text-gray-600">We'll file your formation documents within 1-2 business days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">EIN Application</p>
                    <p className="text-sm text-gray-600">EIN application will be processed within 1-2 weeks</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Completion Notification</p>
                    <p className="text-sm text-gray-600">You'll be notified once your formation is complete</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center pt-4">
              <Button variant="outline" asChild>
                <Link href="/dashboard/companies">
                  View Dashboard
                </Link>
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/formation">
                  Start Another Formation
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

