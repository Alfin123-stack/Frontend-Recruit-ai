// @/hooks/profile/useLogout.ts
// Encapsulates Supabase sign-out logic + redirect.
// Split out so it is easy to mock in tests and reusable in other components.

import { useRouter } from "next/navigation";
import { supabase }  from "@/lib/supabase";

export function useLogout(redirectTo: string = "/") {
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace(redirectTo);
  };

  return { handleLogout };
}
