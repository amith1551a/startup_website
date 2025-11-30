import { redirect } from "next/navigation";

export default function NewCompanyPage() {
  // Redirect to the full 8-step formation flow
  redirect("/dashboard/companies/formation/entity-type");
}

