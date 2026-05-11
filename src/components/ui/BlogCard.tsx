"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types";
import { Clock } from "lucide-react";

interface BlogCardProps {
  post: Post;
  index?: number;
  featured?: boolean;
}

export function BlogCard({ post, index = 0, featured = false }: BlogCardProps) {
  const date = post.published_at ?? post.created_at;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.43, 0.195, 0.02, 1] }}
      className={`group relative border-b border-[rgba(255,255,255,0.06)] pb-10 mb-10 last:border-b-0 last:mb-0 ${
        featured ? "pt-0" : ""
      }`}
    >
      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        {/* Featured image */}
        {post.featured_image && (
          <Link href={`/blog/${post.slug}`} className="flex-shrink-0">
            <div className="relative w-full md:w-48 h-40 rounded-xl overflow-hidden bg-[#161616]">
              <Image
                src={post.featured_image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 192px"
              />
            </div>
          </Link>
        )}

        <div className="flex-1 min-w-0">
          {/* Category badge */}
          {post.category && (
            <Link
              href={`/categories/${post.category.slug}`}
              className="inline-block text-xs font-medium text-[#ecb221] uppercase tracking-widest mb-3 hover:text-[#f9cf53] transition-colors"
            >
              {post.category.name}
            </Link>
          )}

          {/* Title */}
          <Link href={`/blog/${post.slug}`}>
            <h2
              className={`font-display font-medium text-[#f0ece4] leading-tight mb-3 group-hover:text-[#ecb221] transition-colors duration-300 ${
                featured
                  ? "text-2xl sm:text-3xl"
                  : "text-xl sm:text-2xl"
              }`}
            >
              {post.title}
            </h2>
          </Link>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-[#666] text-sm leading-relaxed mb-4 line-clamp-2">
              {post.excerpt}
            </p>
          )}

          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-[#444]">
            <time dateTime={date ?? ""} className="font-medium">
              {date ? formatDate(date) : ""}
            </time>
            <span className="w-1 h-1 rounded-full bg-[#333]" />
            <span className="flex items-center gap-1.5">
              <Clock size={11} />
              {post.reading_time} min read
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="border-b border-[rgba(255,255,255,0.06)] pb-10 mb-10">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="skeleton w-full md:w-48 h-40 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-7 w-3/4 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-2/3 rounded" />
          <div className="skeleton h-3 w-32 rounded mt-4" />
        </div>
      </div>
    </div>
  );
}
