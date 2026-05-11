import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryWithPosts } from "@/lib/supabase-server";
import { BlogCard } from "@/components/ui/BlogCard";
import { FadeIn, AnimatedText } from "@/components/ui/AnimatedText";
import { ArrowLeft } from "lucide-react";

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await getCategoryWithPosts(params.slug);
  if (!result) return { title: "Not Found" };
  return {
    title: result.category.name,
    description: result.category.description ?? `Posts in ${result.category.name}`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const result = await getCategoryWithPosts(params.slug);
  if (!result) notFound();
  const { category, posts } = result;

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <FadeIn className="mb-8">
          <Link href="/categories" className="inline-flex items-center gap-2 text-xs text-[#444] hover:text-[#ecb221] transition-colors group">
            <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
            All Categories
          </Link>
        </FadeIn>

        <FadeIn delay={0.05} className="mb-2">
          <span className="text-xs font-medium text-[#ecb221] uppercase tracking-[0.2em]">Category</span>
        </FadeIn>

        <AnimatedText
          text={category.name}
          tag="h1"
          className="font-display font-medium text-[#f0ece4] mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.04em" }}
        />

        {category.description && (
          <FadeIn delay={0.2} className="mb-10">
            <p className="text-[#555] leading-relaxed">{category.description}</p>
          </FadeIn>
        )}

        <div className="w-full h-px bg-[rgba(255,255,255,0.06)] mb-10" />

        {posts.length ? (
          posts.map((p, i) => <BlogCard key={p.id} post={p} index={i} />)
        ) : (
          <p className="text-[#444] py-20 text-center">No posts in this category yet.</p>
        )}
      </div>
    </div>
  );
}
