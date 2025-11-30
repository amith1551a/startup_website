import { requireAuth } from "@/lib/middleware/auth";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CaseDetails } from "@/components/immigration/CaseDetails";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

interface CasePageProps {
  params: {
    id: string;
  };
}

export default async function CaseDetailPage({ params }: CasePageProps) {
  const session = await requireAuth();
  const supabase = await createClient();
  const userId = (session.user as any).id;

  // Fetch case details
  const { data: caseData, error } = await supabase
    .from("immigration_cases")
    .select(`
      *,
      attorney:users!immigration_cases_attorney_id_fkey(id, name, email)
    `)
    .eq("id", params.id)
    .eq("user_id", userId)
    .single();

  if (error || !caseData) {
    notFound();
  }

  return (
    <DashboardLayout>
      <CaseDetails caseData={caseData} />
    </DashboardLayout>
  );
}

