"use client";

import { useState, useRef } from "react";
import { Upload, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { validateCvFile } from "@/lib/validators/fileValidation";

type Props = {
  onFileSelect: (f: File) => void;
  isLoading: boolean;
};

export default function UploadZone({ onFileSelect, isLoading }: Props) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // FIX (client-side validation): previously only the .pdf extension was checked via
  // .endsWith() -- no size check at all even though the UI copy below
  // promises "Max. 5MB". A file that is too large could make the browser hang while
  // parsing the PDF. Now it is validated & the user is told why it failed
  // via a toast (previously a silent fail / just console.error).
  const handleFile = (f: File | undefined) => {
    if (!f) return;
    const result = validateCvFile(f);
    if (!result.valid) {
      toast.error(result.error);
      return;
    }
    onFileSelect(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => !isLoading && inputRef.current?.click()}
      className="rounded-[16px] p-16 text-center cursor-pointer transition-all duration-300"
      style={{
        border: `1.5px dashed ${dragging ? "color-mix(in srgb, var(--c-ink) 20%, transparent)" : "color-mix(in srgb, var(--c-ink) 7%, transparent)"}`,
        background: dragging ? "color-mix(in srgb, var(--c-ink) 2%, transparent)" : "transparent",
        pointerEvents: isLoading ? "none" : "auto",
        opacity: isLoading ? 0.6 : 1,
      }}>
      <input
        title="Upload CV file (PDF only)"
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = ""; // reset -- so selecting the same file twice still triggers onChange
        }}
      />
      <div
        className="w-[50px] h-[50px] rounded-[12px] flex items-center justify-center mx-auto mb-5"
        style={{
          background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
          border: "1px solid rgba(0,0,0,0.08)",
        }}>
        {isLoading ? (
          <Loader2
            size={20}
            className="animate-spin"
            style={{ color: "rgba(74,222,128,0.6)" }}
          />
        ) : (
          <Upload size={20} style={{ color: "color-mix(in srgb, var(--c-ink2) 69%, transparent)" }} />
        )}
      </div>
      <div
        className="font-semibold text-[1rem] mb-[6px]"
        style={{ color: "color-mix(in srgb, var(--c-ink2) 70%, transparent)" }}>
        {isLoading ? "Analyzing your CV..." : "Upload your CV"}
      </div>
      <p
        className="text-[0.82rem] mb-6"
        style={{ color: "color-mix(in srgb, var(--c-ink2) 62%, transparent)" }}>
        {isLoading
          ? "AI is processing, please wait a moment"
          : "Drag & drop or click the button below · Max. 5MB · PDF"}
      </p>
      {!isLoading && (
        <Button className="bg-violet hover:bg-violet text-onpri font-semibold text-[0.85rem] px-6 py-[9px] rounded-full inline-flex items-center gap-2">
          <Upload size={13} /> Choose CV File
        </Button>
      )}
    </div>
  );
}
