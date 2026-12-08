"use client";

import dynamic from "next/dynamic";

/** Tiptap is heavy; load it only when an editor is actually rendered. */
const RichTextEditor = dynamic(() => import("./RichTextEditor"), {
  ssr: false,
  loading: () => (
    <div className="rounded-[10px] border border-rule bg-ink/[0.02] min-h-[140px]" aria-busy="true" />
  ),
});

export default RichTextEditor;
