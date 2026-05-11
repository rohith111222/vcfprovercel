import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/supabase-server";
import { FadeIn, AnimatedText } from "@/components/ui/AnimatedText";
import { Layers } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Categories",
  description: `Browse all post categories on ${SITE_CONFIG.name}.`,
};

export const revalidate = 300;

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <FadeIn className="mb-3">
          <span className="text-xs font-medium text-[#ecb221] uppercase tracking-[0.2em]">
            Browse by Topic
          </span>
        </FadeIn>

        <AnimatedText
          text="Categories"
          tag="h1"
          className="font-display font-medium text-[#f0ece4] mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.04em" }}
        />

        <FadeIn delay={0.2} className="mb-14">
          <p className="text-[#555] leading-relaxed max-w-xl">
            Explore posts organised by topic — from VMware Cloud Foundation to tutorials and
            technology insights.
          </p>
        </FadeIn>

        <div className="w-full h-px bg-[rgba(255,255,255,0.06)] mb-12" />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <FadeIn key={cat.id} delay={i * 0.07}>
              <Link
                href={`/categories/${cat.slug}`}
                className="group flex items-start gap-4 p-6 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] hover:border-[rgba(236,178,33,0.3)] hover:bg-[rgba(236,178,33,0.03)] transition-all duration-300"
              >
                <div className="mt-0.5 w-8 h-8 rounded-lg bg-[rgba(236,178,33,0.1)] flex items-center justify-center flex-shrink-0 group-hover:bg-[rgba(236,178,33,0.15)] transition-colors duration-300">
                  <Layers size={15} className="text-[#ecb221]" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-medium text-[#f0ece4] group-hover:text-[#ecb221] transition-colors duration-300 mb-1">
                    {cat.name}
                  </h2>
                  {cat.description && (
                    <p className="text-sm text-[#444] leading-relaxed">{cat.description}</p>
                  )}
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {!categories.length && (
          <p className="text-[#444] text-center py-20">No categories yet.</p>
        )}
      </div>
    </div>
  );
}
