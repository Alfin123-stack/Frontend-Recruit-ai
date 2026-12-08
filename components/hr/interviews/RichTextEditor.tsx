"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Bold, Italic, List, ListOrdered } from "lucide-react";

import { isRichTextEmpty, linesToListHtml, listHtmlToLines } from "./richTextUtils";

export { isRichTextEmpty, linesToListHtml, listHtmlToLines };

function ToolbarButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      onClick={onClick}
      className="w-7 h-7 rounded-[7px] flex items-center justify-center transition-all cursor-pointer border"
      style={{
        color: active ? "var(--c-pri)" : "var(--c-muted)",
        background: active ? "color-mix(in srgb, var(--c-pri) 12%, transparent)" : "transparent",
        borderColor: active ? "color-mix(in srgb, var(--c-pri) 30%, transparent)" : "color-mix(in srgb, var(--c-ink) 5%, transparent)",
      }}>
      {icon}
    </button>
  );
}

function EditorToolbar({ editor }: { editor: Editor }) {
  return (
    <div className="flex items-center gap-1 px-2 pt-2">
      <ToolbarButton
        icon={<Bold size={12} />}
        label="Bold"
        active={editor.isActive("bold")}
        onClick={() => editor.chain().focus().toggleBold().run()}
      />
      <ToolbarButton
        icon={<Italic size={12} />}
        label="Italic"
        active={editor.isActive("italic")}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      />
      <ToolbarButton
        icon={<List size={12} />}
        label="Bullet list"
        active={editor.isActive("bulletList")}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      />
      <ToolbarButton
        icon={<ListOrdered size={12} />}
        label="Numbered list"
        active={editor.isActive("orderedList")}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      />
    </div>
  );
}

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
  /** Transform Tiptap's HTML output into whatever string format the
   *  caller's state expects, before passing it to `onChange`. Defaults to
   *  identity (HTML is passed as-is). */
  serialize?: (html: string) => string;
  /** Transform the value stored by the caller into the initial HTML that
   *  Tiptap understands. Defaults to identity (value is treated as HTML). */
  deserialize?: (value: string) => string;
}

// Generic rich text editor based on Tiptap (headless — toolbar & appearance
// are fully custom Tailwind, consistent with RecruitAI's dark/emerald theme).
// Used in any modal that needs a formatted text field (bold, list),
// the result is stored as an HTML string via `onChange` by default —
// or another format via `serialize`/`deserialize` (see linesToListHtml
// / listHtmlToLines above for fields whose format is newline-separated).
export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  minHeight = 110,
  serialize = (html) => html,
  deserialize = (val) => val,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: false }),
      Placeholder.configure({ placeholder: placeholder ?? "" }),
    ],
    content: deserialize(value),
    onUpdate: ({ editor }) => onChange(serialize(editor.getHTML())),
    editorProps: {
      attributes: {
        class: "rich-text-editor-content px-3 pb-2.5 text-[0.82rem] text-ink focus:outline-none",
        style: `min-height: ${minHeight}px`,
      },
    },
    // Hindari mismatch SSR/hydration di Next.js App Router.
    immediatelyRender: false,
  });

  if (!editor) return null;

  return (
    <div
      className="rounded-[10px] transition-all"
      style={{ background: "color-mix(in srgb, var(--c-ink) 3%, transparent)", border: "1px solid rgba(0,0,0,0.07)" }}>
      <EditorToolbar editor={editor} />
      <div className="h-px bg-ink/[0.05] mx-2 my-2" />
      <EditorContent editor={editor} />
      <style jsx global>{`
        .rich-text-editor-content p {
          margin: 0 0 6px 0;
        }
        .rich-text-editor-content ul,
        .rich-text-editor-content ol {
          margin: 0 0 6px 0;
          padding-left: 1.2rem;
        }
        .rich-text-editor-content ul {
          list-style: disc;
        }
        .rich-text-editor-content ol {
          list-style: decimal;
        }
        .rich-text-editor-content strong {
          color: #2B3A37;
        }
        .rich-text-editor-content p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: #66736F;
          pointer-events: none;
          height: 0;
        }
      `}</style>
    </div>
  );
}