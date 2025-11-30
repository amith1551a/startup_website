import { redirect } from "next/navigation";

export default function FormationStartPage() {
  // Redirect to first step
  redirect("/dashboard/companies/formation/entity-type");
}

