"use client";

import { Header } from "./Header";
import { Footer } from "./Footer";
import { usePathname } from "next/navigation";

export function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");

  // Don't wrap dashboard pages - they have their own layout
  if (isDashboard) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

