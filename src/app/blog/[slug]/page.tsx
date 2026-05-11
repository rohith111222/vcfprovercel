import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getRelatedPosts } from "@/lib/supabase-server";
import { formatDate, SITE_CONFIG } from "@/lib/utils";
import { BlogCard } from "@/components/ui/BlogCard";
import { FadeIn } from "@/components/ui/AnimatedText";
import { Clock, ArrowLeft, Calendar } from "lucide-react";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? post.excerpt ?? "",
    openGraph: {
      title: post.seo_title ?? post.title,
      description: post.seo_description ?? post.excerpt ?? "",
      type: "article",
      publishedTime: post.published_at ?? post.created_at,
      authors: [post.author_name],
      ...(post.featured_image && { images: [{ url: post.featured_image }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.seo_title ?? post.title,
      description: post.seo_description ?? post.excerpt ?? "",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.id, post.category_id);
  const date = post.published_at ?? post.created_at;

  return (
    <>
      {/* ── JSON-LD ─────────────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            author: { "@type": "Person", name: post.author_name },
            datePublished: date,
            dateModified: post.updated_at,
            publisher: { "@type": "Organization", name: SITE_CONFIG.name },
          }),
        }}
      />

      <article className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Back */}
          <FadeIn className="mb-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs text-[#444] hover:text-[#ecb221] transition-colors duration-300 group"
            >
              <ArrowLeft
                size={13}
                className="group-hover:-translate-x-0.5 transition-transform duration-300"
              />
              All Posts
            </Link>
          </FadeIn>

          {/* Category */}
          {post.category && (
            <FadeIn delay={0.05} className="mb-4">
              <Link
                href={`/categories/${post.category.slug}`}
                className="text-xs font-medium text-[#ecb221] uppercase tracking-widest hover:text-[#f9cf53] transition-colors"
              >
                {post.category.name}
              </Link>
            </FadeIn>
          )}

          {/* Title */}
          <FadeIn delay={0.1}>
            <h1
              className="font-display font-medium text-[#f0ece4] mb-6 leading-tight"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.75rem)",
                letterSpacing: "-0.03em",
              }}
            >
              {post.title}
            </h1>
          </FadeIn>

          {/* Meta */}
          <FadeIn delay={0.15} className="mb-10">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#444]">
              <div className="flex items-center gap-1.5">
                <Calendar size={12} />
                <time dateTime={date}>{formatDate(date)}</time>
              </div>
              <span className="w-1 h-1 rounded-full bg-[#333]" />
              <div className="flex items-center gap-1.5">
                <Clock size={12} />
                {post.reading_time} min read
              </div>
              <span className="w-1 h-1 rounded-full bg-[#333]" />
              <span>{post.author_name}</span>
            </div>
          </FadeIn>

          {/* Featured Image */}
          {post.featured_image && (
            <FadeIn delay={0.2} className="mb-12">
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#161616]">
                <Image
                  src={post.featured_image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
            </FadeIn>
          )}

          {/* Divider */}
          <div className="w-full h-px bg-[rgba(255,255,255,0.06)] mb-12" />

          {/* Content */}
          <FadeIn delay={0.25}>
            <div
              className="prose-vcf"
              dangerouslySetInnerHTML={{ __html: post.content ?? "" }}
            />
          </FadeIn>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <FadeIn delay={0.3} className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.06)]">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 rounded-full text-xs border border-[rgba(255,255,255,0.08)] text-[#555]"
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Author bio */}
          <FadeIn delay={0.35} className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[rgba(255,255,255,0.08)] flex items-center justify-center flex-shrink-0">
                <span className="font-display text-sm font-medium text-[#ecb221]">PJ</span>
              </div>
              <div>
                <p className="font-display font-medium text-[#f0ece4] text-sm">
                  {post.author_name}
                </p>
                <p className="text-xs text-[#444] mt-0.5">{post.author_role}</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="max-w-3xl mx-auto mt-20 pt-16 border-t border-[rgba(255,255,255,0.06)]">
            <FadeIn className="mb-8">
              <h2
                className="font-display font-medium text-[#f0ece4]"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.025em" }}
              >
                Related Posts
              </h2>
            </FadeIn>
            {related.map((p, i) => (
              <BlogCard key={p.id} post={p} index={i} />
            ))}
          </section>
        )}
      </article>
    </>
  );
}
