import type { Metadata } from "next";
import { Suspense } from "react";
import { getPosts } from "@/lib/supabase-server";
import { BlogCard, BlogCardSkeleton } from "@/components/ui/BlogCard";
import { AnimatedText, FadeIn } from "@/components/ui/AnimatedText";
import { SocialFollowSection } from "@/components/sections/SocialFollowSection";
import { AuthorSection } from "@/components/sections/AuthorSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Home — ${SITE_CONFIG.name}`,
  description: SITE_CONFIG.description,
};

async function BlogFeed() {
  const posts = await getPosts();

  if (!posts.length) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#444] font-body">No posts yet. Check back soon.</p>
      </div>
    );
  }

  return (
    <div>
      {posts.map((post, i) => (
        <BlogCard key={post.id} post={post} index={i} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── Blog Feed ────────────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-10">
        <Suspense
          fallback={
            <div>
              {[0, 1, 2].map((i) => (
                <BlogCardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <BlogFeed />
        </Suspense>
      </section>

      {/* ── Social Follow ─────────────────────────────────────────────── */}
      <SocialFollowSection />

      {/* ── Author Introduction ───────────────────────────────────────── */}
      <AuthorSection />
    </>
  );
}
