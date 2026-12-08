export interface NavLink {
  label: string;
  href: string;
  iconName: "BriefcaseBusiness" | "Building2" | "ScanText" | "BookOpen";
}

export const NAV_LINKS: NavLink[] = [
  { label: "Jobs",        href: "/jobs",      iconName: "BriefcaseBusiness" },
  { label: "Companies",   href: "/companies", iconName: "Building2" },
  { label: "CV Analyzer", href: "/analyze",   iconName: "ScanText" },
  { label: "Blog",        href: "/blog",      iconName: "BookOpen" },
];

export const NAVBAR_ACTIVE_LINK_CLS =
  "text-violet bg-violet/10";

export const NAVBAR_INACTIVE_LINK_CLS =
  "text-reassure hover:text-secondary-ink hover:bg-deep/[0.04]";

export const NAVBAR_MOBILE_ACTIVE_LINK_CLS =
  "text-violet bg-violet/10 border border-violet/20";

export const NAVBAR_MOBILE_INACTIVE_LINK_CLS =
  "text-reassure border border-transparent hover:text-secondary-ink hover:bg-deep/[0.04]";