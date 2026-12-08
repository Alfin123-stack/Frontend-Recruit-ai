"use client";

import { useState, KeyboardEvent } from "react";
import { X } from "lucide-react";

interface JobsTagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  chipColor?: "emerald" | "green" | "blue";
}

export function JobsTagInput({
  value,
  onChange,
  placeholder,
  chipColor = "emerald",
}: JobsTagInputProps) {
  const [input, setInput] = useState("");

  const addTag = (raw: string) => {
    const tag = raw.replace(",", "").trim();
    if (tag && !value.includes(tag)) onChange([...value, tag]);
    setInput("");
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input);
    }
    if (e.key === "Backspace" && input === "" && value.length)
      onChange(value.slice(0, -1));
  };

  const chipCls =
    chipColor === "green"
      ? "bg-[#00c875]/10 text-[#037f4c] border border-[#00c875]/20"
      : chipColor === "blue"
        ? "bg-[#0073ea]/10 text-[var(--c-info)] border border-[#0073ea]/20"
        : "bg-violet/10 text-violet border border-rule";

  return (
    <div
      className="flex flex-wrap gap-[6px] bg-canvas border border-rule rounded-[10px] px-3 py-2 cursor-text focus-within:border-violet/40 focus-within:ring-2 focus-within:ring-violet/8 transition-all min-h-[42px]"
      onClick={(e) =>
        (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()
      }>
      {value.map((tag) => (
        <span
          key={tag}
          className={`inline-flex items-center gap-1 pl-[9px] pr-[6px] py-[3px] rounded-[6px] text-[11px] font-medium ${chipCls}`}>
          {tag}
          <button
            type="button"
            onClick={() => onChange(value.filter((t) => t !== tag))}
            className="flex items-center opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
            aria-label={`remove ${tag}`}>
            <X size={10} />
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKey}
        onBlur={() => input.trim() && addTag(input)}
        placeholder={value.length === 0 ? placeholder : ""}
        className="flex-1 min-w-[160px] bg-transparent outline-none text-[0.83rem] text-ink placeholder:text-reassure"
      />
    </div>
  );
}
