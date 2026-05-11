import type { Metadata } from "next";
import { Suspense } from "react";
import { getPosts, getCategories } from "@/lib/supabase-server";
import { BlogCard, BlogCardSkeleton } from "@/components/ui/BlogCard";
import { FadeIn, AnimatedText } from "@/components/ui/AnimatedText";
import { SearchBar } from "@/components/ui/SearchBar";
import { SITE_CONFIG } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: `All posts by ${SITE_CONFIG.author.name} on ${SITE_CONFIG.name}.`,
};

export const revalidate = 60;

async function PostList({ search }: { search?: string }) {
  const posts = await getPosts();
  const filtered = search
    ? posts.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          (p.excerpt ?? "").toLowerCase().includes(search.toLowerCase())
      )
    : posts;

  if (!filtered.length) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#444] font-body text-lg">
          {search ? `No posts found for "${search}"` : "No posts yet. Check back soon."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {filtered.map((post, i) => (
        <BlogCard key={post.id} post={post} index={i} />
      ))}
    </div>
  );
}

async function CategoryPills() {
  const categories = await getCategories();
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      <Link
        href="/blog"
        className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#ecb221] text-[#0c0c0c] transition-all duration-300"
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/categories/${cat.slug}`}
          className="px-4 py-1.5 rounded-full text-xs font-medium border border-[rgba(255,255,255,0.08)] text-[#555] hover:text-[#f0ece4] hover:border-[rgba(255,255,255,0.15)] transition-all duration-300"
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const search = searchParams?.q;

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <FadeIn className="mb-3">
          <span className="text-xs font-medium text-[#ecb221] uppercase tracking-[0.2em]">
            The Archive
          </span>
        </FadeIn>

        <AnimatedText
          text="All Posts"
          tag="h1"
          className="font-display font-medium text-[#f0ece4] mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.04em" }}
        />

        <FadeIn delay={0.2} className="mb-10">
          <p className="text-[#555] leading-relaxed max-w-xl">
            Writing on VMware Cloud Foundation, infrastructure, technology, and the craft of{" "}
            journalism.
          </p>
        </FadeIn>

        {/* Search */}
        <FadeIn delay={0.25} className="mb-8">
          <SearchBar defaultValue={search} />
        </FadeIn>

        {/* Category pills */}
        <Suspense fallback={<div className="h-10 mb-10" />}>
          <CategoryPills />
        </Suspense>

        {/* Divider */}
        <div className="w-full h-px bg-[rgba(255,255,255,0.06)] mb-10" />

        {/* Posts */}
        <Suspense
          fallback={
            <div>
              {[0, 1, 2].map((i) => (
                <BlogCardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <PostList search={search} />
        </Suspense>
      </div>
    </div>
  );
}
