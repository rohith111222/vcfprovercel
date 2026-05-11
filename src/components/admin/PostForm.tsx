"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { generateSlug, estimateReadingTime } from "@/lib/utils";
import type { Category, Tag, PostFormData } from "@/types";
import { Save, Eye, RefreshCw, Loader } from "lucide-react";

const RichTextEditor = dynamic(
  () => import("@/components/admin/RichTextEditor").then((m) => m.RichTextEditor),
  { ssr: false, loading: () => <div className="h-64 skeleton rounded-xl" /> }
);

interface PostFormProps {
  initialData?: Partial<PostFormData> & { id?: string };
  categories: Category[];
  tags: Tag[];
  mode: "create" | "edit";
}

export function PostForm({ initialData, categories, tags, mode }: PostFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<PostFormData>({
    title: initialData?.title ?? "",
    slug: initialData?.slug ?? "",
    content: initialData?.content ?? "",
    excerpt: initialData?.excerpt ?? "",
    featured_image: initialData?.featured_image ?? "",
    category_id: initialData?.category_id ?? "",
    tag_ids: initialData?.tag_ids ?? [],
    status: initialData?.status ?? "draft",
    reading_time: initialData?.reading_time ?? 1,
    seo_title: initialData?.seo_title ?? "",
    seo_description: initialData?.seo_description ?? "",
  });

  const set = (key: keyof PostFormData, val: any) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleTitleChange = (title: string) => {
    set("title", title);
    if (mode === "create") set("slug", generateSlug(title));
    if (!form.seo_title) set("seo_title", title);
  };

  const handleContentChange = useCallback((content: string) => {
    set("content", content);
    set("reading_time", estimateReadingTime(content));
  }, []);

  async function handleSave(status: "draft" | "published") {
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, status };
      const url = mode === "edit" && initialData?.id
        ? `/api/posts/${initialData.id}`
        : "/api/posts";
      const method = mode === "edit" ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to save");
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const fieldClass =
    "w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#f0ece4] placeholder-[#333] text-sm focus:outline-none focus:border-[#ecb221] focus:ring-1 focus:ring-[rgba(236,178,33,0.3)] transition-all duration-300";

  const labelClass = "block text-xs text-[#555] uppercase tracking-widest mb-1.5";

  return (
    <div className="min-h-screen bg-[#0c0c0c]">
      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-medium text-[#f0ece4]">
              {mode === "create" ? "New Post" : "Edit Post"}
            </h1>
            <p className="text-sm text-[#444] mt-1">
              {form.reading_time} min read · {form.status}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {mode === "edit" && initialData?.slug && (
              <a
                href={`/blog/${initialData.slug}`}
                target="_blank"
                className="p-2 rounded-lg border border-[rgba(255,255,255,0.08)] text-[#444] hover:text-[#f0ece4] transition-colors"
                title="Preview"
              >
                <Eye size={15} />
              </a>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("draft")}
              className="px-4 py-2.5 rounded-xl border border-[rgba(255,255,255,0.1)] text-sm text-[#555] hover:text-[#f0ece4] transition-colors disabled:opacity-40 flex items-center gap-2"
            >
              {saving ? <Loader size={13} className="animate-spin" /> : <Save size={13} />}
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("published")}
              className="px-4 py-2.5 rounded-xl bg-[#ecb221] text-[#0c0c0c] text-sm font-medium hover:bg-[#f9cf53] transition-colors disabled:opacity-40 flex items-center gap-2"
            >
              {saving ? <Loader size={13} className="animate-spin" /> : null}
              Publish
            </button>
          </div>
        </div>

        {error && (
          <p className="mb-6 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-5">
            {/* Title */}
            <div>
              <label className={labelClass}>Title *</label>
              <input
                type="text"
                required
                placeholder="Post title…"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className={`${fieldClass} text-lg font-display`}
              />
            </div>

            {/* Slug */}
            <div>
              <label className={labelClass}>Slug</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => set("slug", e.target.value)}
                  className={fieldClass}
                  placeholder="post-slug"
                />
                <button
                  type="button"
                  onClick={() => set("slug", generateSlug(form.title))}
                  className="px-3 rounded-xl border border-[rgba(255,255,255,0.08)] text-[#444] hover:text-[#f0ece4] transition-colors flex-shrink-0"
                  title="Regenerate slug"
                >
                  <RefreshCw size={13} />
                </button>
              </div>
            </div>

            {/* Excerpt */}
            <div>
              <label className={labelClass}>Excerpt</label>
              <textarea
                rows={3}
                placeholder="Short description shown in post listings…"
                value={form.excerpt}
                onChange={(e) => set("excerpt", e.target.value)}
                className={`${fieldClass} resize-none`}
              />
            </div>

            {/* Content */}
            <div>
              <label className={labelClass}>Content</label>
              <RichTextEditor
                value={form.content}
                onChange={handleContentChange}
                placeholder="Write your post here…"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Featured image */}
            <div className="p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
              <label className={labelClass}>Featured Image URL</label>
              <input
                type="url"
                placeholder="https://…"
                value={form.featured_image}
                onChange={(e) => set("featured_image", e.target.value)}
                className={fieldClass}
              />
              {form.featured_image && (
                <img
                  src={form.featured_image}
                  alt="preview"
                  className="mt-3 w-full aspect-video object-cover rounded-lg"
                />
              )}
            </div>

            {/* Category */}
            <div className="p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
              <label className={labelClass}>Category</label>
              <select
                value={form.category_id}
                onChange={(e) => set("category_id", e.target.value)}
                className={`${fieldClass} appearance-none cursor-pointer`}
              >
                <option value="">— None —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
                <label className={labelClass}>Tags</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag) => {
                    const selected = form.tag_ids.includes(tag.id);
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() =>
                          set(
                            "tag_ids",
                            selected
                              ? form.tag_ids.filter((id) => id !== tag.id)
                              : [...form.tag_ids, tag.id]
                          )
                        }
                        className={`px-3 py-1 rounded-full text-xs border transition-all duration-200 ${
                          selected
                            ? "bg-[#ecb221] text-[#0c0c0c] border-[#ecb221]"
                            : "border-[rgba(255,255,255,0.08)] text-[#555] hover:text-[#f0ece4]"
                        }`}
                      >
                        #{tag.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SEO */}
            <div className="p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
              <p className="text-xs font-medium text-[#ecb221] uppercase tracking-widest mb-4">SEO</p>
              <div className="space-y-3">
                <div>
                  <label className={labelClass}>Meta Title</label>
                  <input
                    type="text"
                    placeholder="SEO title…"
                    value={form.seo_title}
                    onChange={(e) => set("seo_title", e.target.value)}
                    className={fieldClass}
                    maxLength={60}
                  />
                  <p className="text-xs text-[#444] mt-1">{form.seo_title.length}/60</p>
                </div>
                <div>
                  <label className={labelClass}>Meta Description</label>
                  <textarea
                    rows={3}
                    placeholder="SEO description…"
                    value={form.seo_description}
                    onChange={(e) => set("seo_description", e.target.value)}
                    className={`${fieldClass} resize-none`}
                    maxLength={160}
                  />
                  <p className="text-xs text-[#444] mt-1">{form.seo_description.length}/160</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
