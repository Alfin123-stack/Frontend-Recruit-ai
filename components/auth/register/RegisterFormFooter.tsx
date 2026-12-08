import Link from "next/link";
import { SecurityBadges } from "@/components/auth/SecurityBadges";

export function RegisterFormFooter() {
  return (
    <>
      <p className="text-center mt-6 text-[0.83rem] text-nav">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-violet font-semibold hover:text-violet transition-colors">
          Sign in here →
        </Link>
      </p>

      <p className="text-center text-[0.7rem] text-nav leading-relaxed mt-3">
        By signing up, you agree to our{" "}
        <Link
          href="/terms"
          className="text-reassure hover:text-violet transition-colors underline underline-offset-2">
          Terms &amp; Conditions
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy"
          className="text-reassure hover:text-violet transition-colors underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="mt-5">
        <SecurityBadges />
      </div>
    </>
  );
}
