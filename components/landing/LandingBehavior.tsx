"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { initLanding } from "./landingBehavior";
import "./landing.css";

export default function LandingBehavior() {
  const router = useRouter();
  useEffect(() => {
    const off = initLanding();
    const root = document.querySelector(".lp");
    const click = (e: Event) => {
      const a = (e.target as HTMLElement).closest("a");
      const h = a?.getAttribute("href") || "";
      if (a && h.startsWith("/")) { e.preventDefault(); router.push(h); }
    };
    root?.addEventListener("click", click);
    return () => { off(); root?.removeEventListener("click", click); };
  }, [router]);
  return null;
}
