"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { FormationProvider } from "@/contexts/FormationContext";
import { FormationProgressBar } from "@/components/formation/ProgressBar";

// List of step routes that require authentication
const PROTECTED_ROUTES = [
  "/formation/entity-type",
  "/formation/state",
  "/formation/company-details",
  "/formation/members",
  "/formation/packages",
  "/formation/additional-services",
  "/formation/agreements",
  "/formation/review-payment",
];

export default function FormationPageWrapper({ 
  children 
}: { 
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  
  // Check if we're on the landing page (exactly /formation)
  const isLandingPage = pathname === "/formation";
  
  // Check if current route is a protected step page
  const isProtectedRoute = PROTECTED_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route + "/")
  );
  
  // Redirect to login if trying to access protected route without authentication
  useEffect(() => {
    if (isProtectedRoute && status === "unauthenticated") {
      router.push("/login?returnTo=" + encodeURIComponent(pathname));
    }
  }, [isProtectedRoute, status, router, pathname]);
  
  // If it's the landing page, just render children (no auth needed, no FormationProvider)
  if (isLandingPage) {
    return <>{children}</>;
  }
  
  // For protected step pages, check authentication and wrap with FormationProvider
  if (isProtectedRoute) {
    // Show loading while checking authentication
    if (status === "loading") {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-gray-600">Loading...</div>
        </div>
      );
    }
    
    // If not authenticated, don't render (redirect will happen via useEffect)
    if (status === "unauthenticated" || !session) {
      return null;
    }
    
    // Authenticated - wrap with FormationProvider and show step layout
    return (
      <FormationProvider>
        <div className="min-h-screen bg-gray-50">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Company Formation
                </h1>
                <p className="text-gray-600">
                  Complete the steps below to form your business entity
                </p>
              </div>
              <FormationProgressBar />
              <div className="mt-8">{children}</div>
            </div>
          </div>
        </div>
      </FormationProvider>
    );
  }
  
  // For other routes (like success page), just render children
  return <>{children}</>;
}

