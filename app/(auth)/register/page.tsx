import { Suspense } from "react";
import { redirect } from "next/navigation";

import { getServerSession } from "@/lib/auth/getServerSession";
import { RegisterForm } from "@/components/auth/register/RegisterForm";
import { RegisterSkeleton } from "@/components/auth/register/RegisterSkeleton";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Sign Up — Create a New Account",
  description:
    "Sign up and start analyzing your CV with AI. Free for candidates, no credit card required.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ provider?: string }>;
}) {
  const params = await searchParams;
  const isGoogleOnboarding = params.provider === "google";

  console.log("=== REGISTER PAGE ===", params);
  console.log("isGoogleOnboarding:", isGoogleOnboarding);

  if (!isGoogleOnboarding) {
    const session = await getServerSession();
    if (session) {
      const role = session.user.user_metadata?.role;
      redirect(role === "hr" ? "/dashboard/hr" : "/dashboard/candidate");
    }
  }

  return (
    <div className="w-full">
      <Suspense fallback={<RegisterSkeleton />}>
        <RegisterForm />
      </Suspense>
    </div>
  );
}