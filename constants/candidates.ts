// constants/candidates.ts
// Status, colors, and pagination for the HR-side candidates table.

import type { CandidateStatus, StatusFilter } from "@/types/candidates";

// FIX: the "accepted" key was removed from here. CandidateStatus no longer
// has "accepted" (see types/candidates.ts) — deriveDisplayStatus never
// returns this value as `status`, because the backend sets status to
// "hired" in the same row when offer_status becomes "accepted". The
// "accepted" value is still kept permanently as history in the offer_status
// column (see OfferStatus in types/candidate/dashboard.ts), it just isn't
// relevant as a color/label entry here because it's never used to render a
// CandidateStatus badge.
export const STATUS_CONFIG: Record<
  CandidateStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  applied: {
    label: "Applied",
    color: "#2B3A37",
    bg: "#F1ECE0",
    border: "#C9C1AE",
  },
  review: {
    label: "Screening",
    color: "#14201E",
    bg: "#ffb900",
    border: "#ffb900",
  },
  shortlisted: {
    // FIX: the label used to be "Interview" — wrong. That made the status badge
    // show "Interview" as soon as HR clicked Shortlist, even though the
    // stored status is correctly "shortlisted" and no logic is waiting for an
    // interview form to be filled in. An interview is a separate schedule
    // (see types/calendar.ts), not a stage of CandidateStatus — so the label
    // here should be just "Shortlisted".
    label: "Shortlisted",
    color: "#ffffff",
    bg: "#00c875",
    border: "#00c875",
  },
  rejected: {
    label: "Rejected",
    color: "#ffffff",
    bg: "#df2f4a",
    border: "#df2f4a",
  },
  hired: {
    label: "Hired",
    color: "#ffffff",
    bg: "#037f4c",
    border: "#037f4c",
  },
  offered: {
    label: "Offer Sent",
    color: "#14201E",
    bg: "#F2A33A",
    border: "#F2A33A",
  },
  declined: {
    label: "Offer Declined",
    color: "#14201E",
    bg: "#c4c4c4",
    border: "#c4c4c4",
  },
  expired: {
    label: "Offer Expired",
    color: "#ffffff",
    bg: "#797e93",
    border: "#797e93",
  },
  // ADDED: 3 new automatic statuses (see the comment on CandidateStatus,
  // types/candidates.ts, for when each of these is set).
  interview: {
    label: "Interview",
    color: "#ffffff",
    bg: "#0073ea",
    border: "#0073ea",
  },
  evaluated: {
    label: "Evaluated",
    color: "#ffffff",
    bg: "#0E5C52",
    border: "#0E5C52",
  },
  onboard: {
    label: "Onboarding",
    color: "#14201E",
    bg: "#00d2d2",
    border: "#00d2d2",
  },
} as const;

/** @deprecated Use getPaletteColor from @/constants/shared */
export { PALETTE_COLORS as JOB_COLORS } from "./shared";

export const ROWS_PER_PAGE = 8;

// FIX: Review + Shortlisted merged into one tab ("In Review") — tabs
// went from 7 to 6. Each entry now has `statuses: CandidateStatus[]`
// (more than 1 status per tab) instead of a single key like before,
// so the combined tab can still count & filter both statuses without
// changing the CandidateStatus values in the underlying data.
//
// `key` is kept as a StatusFilter to be used as activeStatus/onStatusChange
// (and as the React key) — the value "review" is used as the representative
// key for the combined tab, BUT matching always goes through the `statuses`
// array, not `c.status === key`. See CandidatesFilterBar.tsx (countFor/isActive)
// and make sure the table row filtering in CandidatesTable.tsx also uses
// `statuses.includes(c.status)`, not strict equality — if it still uses
// `c.status === activeStatus`, "shortlisted" candidates won't be filtered
// in when the "In Review" tab is selected.
export const STATUS_TABS: Array<{
  key: StatusFilter;
  label: string;
  statuses: CandidateStatus[];
}> = [
  { key: "all", label: "All", statuses: [] },
  { key: "applied", label: "Applied", statuses: ["applied"] },
  {
    key: "review",
    label: "In Review",
    statuses: ["review", "shortlisted"],
  },
  { key: "interview", label: "Interview", statuses: ["interview"] },
  { key: "evaluated", label: "Evaluated", statuses: ["evaluated"] },
  { key: "offered", label: "Offer Sent", statuses: ["offered"] },
  // FIX: "onboard" is split into its own tab, no longer merged into
  // "hired" — to be consistent with the interview/evaluated pattern (statuses
  // that get their own tab automatically) and so HR can filter candidates who
  // have been sent the onboarding email separately from those that are just
  // plain "hired". `statuses: ["hired"]` below is now purely "hired",
  // no longer ["hired", "onboard"].
  { key: "hired", label: "Hired", statuses: ["hired"] },
  { key: "onboard", label: "Onboarding", statuses: ["onboard"] },
  { key: "rejected", label: "Rejected", statuses: ["rejected"] },
];