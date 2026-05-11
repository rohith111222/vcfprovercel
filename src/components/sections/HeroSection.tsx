"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { SITE_CONFIG } from "@/lib/utils";

export function HeroSection() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0, transformOrigin: "left" },
      { scaleX: 1, duration: 1.2, delay: 0.8, ease: "power3.out" }
    );
  }, []);

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#ecb221] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-[#ecb221] opacity-[0.03] blur-[80px]" />
      </div>

      {/* Site name */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.43, 0.195, 0.02, 1] }}
        className="mb-6 flex items-center gap-2"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#ecb221] animate-pulse" />
        <span className="text-xs font-medium text-[#ecb221] uppercase tracking-[0.2em]">
          The first blog about VMware
        </span>
      </motion.div>

      {/* Main heading */}
      <div className="text-center max-w-5xl mx-auto mb-8">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.43, 0.195, 0.02, 1] }}
          className="font-display font-medium text-[#f0ece4] leading-[1.05]"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            letterSpacing: "-0.04em",
          }}
        >
          VCF{" "}
          <em className="text-gradient-amber not-italic">Pro</em>
        </motion.h1>
      </div>

      {/* Animated divider */}
      <div
        ref={lineRef}
        className="w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.12)] to-transparent mb-8"
      />

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.43, 0.195, 0.02, 1] }}
        className="text-center text-[#666] text-base sm:text-lg max-w-xl mb-10 font-body leading-relaxed"
      >
        {SITE_CONFIG.description}
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: [0.43, 0.195, 0.02, 1] }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ecb221] text-[#0c0c0c] font-medium text-sm hover:bg-[#f9cf53] transition-colors duration-300"
        >
          Read the Blog
          <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-300" />
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[rgba(255,255,255,0.1)] text-[#888] text-sm hover:text-[#f0ece4] hover:border-[rgba(255,255,255,0.2)] transition-all duration-300"
        >
          About Peter
        </Link>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-[rgba(255,255,255,0.08)] to-transparent animate-[fadeIn_1s_ease_1.5s_both]" />
      </motion.div>
    </section>
  );
}
