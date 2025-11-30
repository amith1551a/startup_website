import { Metadata } from "next";
import FormationPageWrapper from "@/components/formation/FormationPageWrapper";

export const metadata: Metadata = {
  title: "Company Formation | Business Platform",
  description: "Form your US business entity step by step",
};

export default function FormationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Let FormationPageWrapper handle authentication checks and conditional wrapping
  // It will check pathname and only protect step pages, not the landing page
  return (
    <FormationPageWrapper>
      {children}
    </FormationPageWrapper>
  );
}

