"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold, Italic, Strikethrough, Code, Heading2, Heading3,
  List, ListOrdered, Quote, Link2, ImageIcon, Undo, Redo, Minus,
} from "lucide-react";
import { useCallback, useEffect } from "react";

interface RichTextEditorProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ inline: false, allowBase64: true }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: placeholder ?? "Start writing…" }),
    ],
    content: value,
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "min-h-[400px] focus:outline-none",
      },
    },
  });

  // Sync external value changes (e.g. on edit load)
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value, false);
    }
  }, [value, editor]);

  const addLink = useCallback(() => {
    if (!editor) return;
    const url = window.prompt("Enter URL");
    if (url) editor.chain().focus().setLink({ href: url }).run();
  }, [editor]);

  const addImage = useCallback(() => {
    if (!editor) return;
    const url = window.prompt("Enter image URL");
    if (url) editor.chain().focus().setImage({ src: url }).run();
  }, [editor]);

  if (!editor) return null;

  const tools = [
    { icon: <Undo size={14} />, action: () => editor.chain().focus().undo().run(), label: "Undo" },
    { icon: <Redo size={14} />, action: () => editor.chain().focus().redo().run(), label: "Redo" },
    "sep",
    { icon: <Bold size={14} />, action: () => editor.chain().focus().toggleBold().run(), label: "Bold", active: editor.isActive("bold") },
    { icon: <Italic size={14} />, action: () => editor.chain().focus().toggleItalic().run(), label: "Italic", active: editor.isActive("italic") },
    { icon: <Strikethrough size={14} />, action: () => editor.chain().focus().toggleStrike().run(), label: "Strike", active: editor.isActive("strike") },
    { icon: <Code size={14} />, action: () => editor.chain().focus().toggleCode().run(), label: "Code", active: editor.isActive("code") },
    "sep",
    { icon: <Heading2 size={14} />, action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), label: "H2", active: editor.isActive("heading", { level: 2 }) },
    { icon: <Heading3 size={14} />, action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), label: "H3", active: editor.isActive("heading", { level: 3 }) },
    "sep",
    { icon: <List size={14} />, action: () => editor.chain().focus().toggleBulletList().run(), label: "Bullet", active: editor.isActive("bulletList") },
    { icon: <ListOrdered size={14} />, action: () => editor.chain().focus().toggleOrderedList().run(), label: "Ordered", active: editor.isActive("orderedList") },
    { icon: <Quote size={14} />, action: () => editor.chain().focus().toggleBlockquote().run(), label: "Quote", active: editor.isActive("blockquote") },
    { icon: <Minus size={14} />, action: () => editor.chain().focus().setHorizontalRule().run(), label: "HR" },
    "sep",
    { icon: <Link2 size={14} />, action: addLink, label: "Link", active: editor.isActive("link") },
    { icon: <ImageIcon size={14} />, action: addImage, label: "Image" },
  ];

  return (
    <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-0.5 p-2 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
        {tools.map((tool, i) => {
          if (tool === "sep") {
            return <div key={`sep-${i}`} className="w-px h-5 bg-[rgba(255,255,255,0.08)] mx-1" />;
          }
          const t = tool as { icon: React.ReactNode; action: () => void; label: string; active?: boolean };
          return (
            <button
              key={t.label}
              type="button"
              onClick={t.action}
              title={t.label}
              className={`p-2 rounded-lg transition-all duration-150 ${
                t.active
                  ? "bg-[#ecb221] text-[#0c0c0c]"
                  : "text-[#555] hover:text-[#f0ece4] hover:bg-[rgba(255,255,255,0.06)]"
              }`}
            >
              {t.icon}
            </button>
          );
        })}
      </div>

      {/* Editor */}
      <EditorContent editor={editor} className="px-1" />
    </div>
  );
}
