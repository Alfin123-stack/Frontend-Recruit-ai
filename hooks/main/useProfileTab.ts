// @/hooks/profile/useProfileTab.ts
// Manages the active tab state for ProfileShell.
// Kept separate so it's easy to extend (e.g. sync to a URL query param).

import { useState } from "react";
import { ProfileTab } from "@/types/main/profile";

export function useProfileTab(initial: ProfileTab = "profile") {
  const [activeTab, setActiveTab] = useState<ProfileTab>(initial);
  return { activeTab, setActiveTab };
}
