import type { Metadata } from "next";
import "./globals.css";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { ChatWidget } from "@/components/marketing/ChatWidget";
import { SessionProvider } from "@/components/providers/SessionProvider";

export const metadata: Metadata = {
  title: "Business Platform - One-Stop Shop for US Business Formation",
  description: "Complete platform for international entrepreneurs launching US businesses. Company formation, immigration services, IT/MSP support, and ongoing compliance.",
  keywords: ["US business formation", "company formation", "immigration services", "IT support", "MSP services", "business compliance"],
  authors: [{ name: "Business Platform" }],
  openGraph: {
    title: "Business Platform - One-Stop Shop for US Business Formation",
    description: "Complete platform for international entrepreneurs launching US businesses.",
    type: "website",
    locale: "en_US",
    siteName: "Business Platform",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Platform - One-Stop Shop for US Business Formation",
    description: "Complete platform for international entrepreneurs launching US businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <MarketingLayout>{children}</MarketingLayout>
          <ChatWidget />
        </SessionProvider>
      </body>
    </html>
  );
}

