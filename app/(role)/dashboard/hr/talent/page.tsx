import type { Metadata } from "next";
import { TalentPoolClient } from "@/components/hr/talent/TalentPoolClient";

export const metadata: Metadata = {
  title: "Talent Pool — HR Dashboard",
  description: "Search every applicant across your openings, tag promising people and find them again later.",
};

export const dynamic = "force-dynamic";

export default function TalentPoolPage() {
  return <TalentPoolClient />;
}
