import { requireAuth } from "@/lib/middleware/auth";
import { CompanyDetails } from "@/components/companies/CompanyDetails";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

interface CompanyPageProps {
  params: {
    id: string;
  };
}

export default async function CompanyDetailPage({ params }: CompanyPageProps) {
  const session = await requireAuth();
  const supabase = await createClient();
  const userId = (session.user as any).id;

  // Fetch company details
  const { data: company, error } = await supabase
    .from("companies")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", userId)
    .single();

  if (error || !company) {
    notFound();
  }

  return <CompanyDetails company={company} />;
}

