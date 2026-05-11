"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/ui/AnimatedText";

const InstagramIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 4.622c2.403 0 2.688.009 3.637.052.877.04 1.354.187 1.671.31.42.163.72.358 1.035.673.315.315.51.615.673 1.035.123.317.27.794.31 1.671C19.37 9.312 19.378 9.597 19.378 12s-.009 2.688-.052 3.637c-.04.877-.187 1.354-.31 1.671a2.74 2.74 0 01-.673 1.035 2.74 2.74 0 01-1.035.673c-.317.123-.794.27-1.671.31C14.688 19.37 14.403 19.378 12 19.378s-2.688-.009-3.637-.052c-.877-.04-1.354-.187-1.671-.31a2.74 2.74 0 01-1.035-.673 2.74 2.74 0 01-.673-1.035c-.123-.317-.27-.794-.31-1.671C4.631 14.688 4.622 14.403 4.622 12s.009-2.688.052-3.637c.04-.877.187-1.354.31-1.671a2.74 2.74 0 01.673-1.035 2.74 2.74 0 011.035-.673c.317-.123.794-.27 1.671-.31C9.312 4.631 9.597 4.622 12 4.622M12 3C9.556 3 9.249 3.01 8.289 3.054 7.331 3.098 6.677 3.25 6.105 3.472a4.61 4.61 0 00-1.594 1.038A4.61 4.61 0 003.472 6.105C3.25 6.677 3.098 7.331 3.054 8.289 3.01 9.249 3 9.556 3 12c0 2.444.01 2.751.054 3.711.044.958.196 1.612.418 2.185a4.617 4.617 0 001.038 1.594A4.617 4.617 0 006.105 20.528c.572.222 1.227.375 2.185.418C9.249 20.99 9.556 21 12 21s2.751-.01 3.711-.054c.958-.044 1.612-.196 2.185-.418a4.617 4.617 0 001.594-1.038 4.617 4.617 0 001.038-1.594c.222-.572.375-1.227.418-2.185C20.99 14.751 21 14.444 21 12s-.01-2.751-.054-3.711c-.044-.958-.196-1.612-.418-2.185a4.617 4.617 0 00-1.038-1.594A4.617 4.617 0 0017.895 3.472C17.323 3.25 16.669 3.098 15.711 3.054 14.751 3.01 14.444 3 12 3zm0 4.378a4.622 4.622 0 100 9.244 4.622 4.622 0 000-9.244zM12 15a3 3 0 110-6 3 3 0 010 6zm4.804-8.884a1.08 1.08 0 100 2.16 1.08 1.08 0 000-2.16z" />
  </svg>
);

// Placeholder gallery tiles to match the original 4-column image grid
const placeholderTiles = Array.from({ length: 8 }, (_, i) => i);

export function SocialFollowSection() {
  return (
    <section className="bg-[#0f0f0f] border-t border-b border-[rgba(255,255,255,0.06)] py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Instagram icon */}
        <FadeIn>
          <a
            href="#"
            className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-[rgba(255,255,255,0.1)] text-[#888] hover:text-[#ecb221] hover:border-[#ecb221] transition-all duration-300 mb-5 mx-auto"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
        </FadeIn>

        {/* Heading */}
        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#f0ece4] mb-2">
            Follow Me On Social Media
          </h2>
        </FadeIn>

        {/* Handle */}
        <FadeIn delay={0.2}>
          <p className="text-[#666] text-sm mb-10">@PeterJohnson</p>
        </FadeIn>

        {/* Image grid — 4 columns, 2 rows */}
        <div className="grid grid-cols-4 gap-1.5">
          {placeholderTiles.map((i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.43, 0.195, 0.02, 1] }}
              className="relative aspect-square overflow-hidden rounded-lg bg-[#161616] group"
              aria-label={`Instagram post ${i + 1}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(236,178,33,0.05)] to-[rgba(0,0,0,0)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#ecb221] text-lg">+</span>
              </div>
              {/* Decorative gradient background per tile */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `hsl(${(i * 47 + 30) % 360}, 15%, ${8 + (i % 3) * 3}%)`,
                }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
