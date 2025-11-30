"use client";

import { memo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  Plane,
  Server,
  Upload,
  Calendar,
  Plus,
} from "lucide-react";
import Link from "next/link";

const actions = [
  {
    name: "Start Company Formation",
    description: "Form your US business entity",
    icon: Building2,
    href: "/dashboard/companies/new",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    name: "Start Visa Application",
    description: "Apply for a US visa",
    icon: Plane,
    href: "/dashboard/immigration/new",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    name: "Request IT Service",
    description: "Set up IT infrastructure",
    icon: Server,
    href: "/dashboard/it-services/new",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    name: "Upload Document",
    description: "Upload important documents",
    icon: Upload,
    href: "/dashboard/documents/upload",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    name: "Book Consultation",
    description: "Schedule a free consultation",
    icon: Calendar,
    href: "/book-consultation",
    color: "text-pink-600",
    bgColor: "bg-pink-50",
  },
];

export const QuickActions = memo(function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>
          Get started with our services or manage your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.name} href={action.href}>
                <Button
                  variant="outline"
                  className="w-full h-auto flex flex-col items-start gap-2 p-4 hover:bg-accent"
                >
                  <div className="flex items-center gap-3 w-full">
                    <div
                      className={`p-2 rounded-lg ${action.bgColor} ${action.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-sm">{action.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {action.description}
                      </p>
                    </div>
                    <Plus className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Button>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
});

