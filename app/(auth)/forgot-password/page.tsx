"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/login` });
    setState(error ? "error" : "sent");
  };
  return (
    <div className="w-full">
      <h1 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em]">Forgot password</h1>
      <p className="mt-2 text-[15px] text-nav">Enter your email and we’ll send you a link to reset your password.</p>
      {state === "sent" ? (
        <p className="mt-6 rounded-[12px] bg-soft p-4 text-[14px]">If that email is registered, a reset link has been sent. Check your inbox.</p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" className="h-[46px] w-full rounded-[6px] border border-[#c5c7d0] px-4 text-[15px] outline-none focus:border-violet" />
          {state === "error" && <p className="text-[13px] text-[var(--c-bad)]">Failed to send. Please try again.</p>}
          <button disabled={state === "loading"} className="h-[50px] w-full rounded-[160px] bg-violet text-[16px] text-onpri transition hover:opacity-90 disabled:opacity-60">{state === "loading" ? "Sending…" : "Send reset link"}</button>
        </form>
      )}
      <Link href="/login" className="mt-6 block text-center text-[14px] text-violet no-underline">Back to sign in</Link>
    </div>
  );
}
