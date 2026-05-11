import type { Metadata } from "next";
import { FadeIn, AnimatedText } from "@/components/ui/AnimatedText";
import { ContactForm } from "@/components/ui/ContactForm";
import { SITE_CONFIG } from "@/lib/utils";
import { MapPin, Twitter, Instagram, Facebook } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE_CONFIG.author.name}.`,
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <FadeIn className="mb-3">
          <span className="text-xs font-medium text-[#ecb221] uppercase tracking-[0.2em]">Get in touch</span>
        </FadeIn>
        <AnimatedText
          text="Contact"
          tag="h1"
          className="font-display font-medium text-[#f0ece4] mb-12"
          style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)", letterSpacing: "-0.05em" }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div>
            <FadeIn delay={0.1} className="mb-10">
              <p className="text-[#666] leading-relaxed text-base sm:text-lg">
                Have a question, story idea, or collaboration proposal?{" "}
                <span className="text-[#f0ece4]">Peter</span> would love to hear from you.
              </p>
            </FadeIn>

            {/* Address */}
            <FadeIn delay={0.15} className="mb-8">
              <div className="flex gap-4">
                <div className="mt-1 w-8 h-8 rounded-lg bg-[rgba(236,178,33,0.1)] flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-[#ecb221]" />
                </div>
                <div>
                  <p className="text-xs text-[#444] uppercase tracking-widest mb-2">Address</p>
                  <address className="not-italic text-[#666] leading-relaxed text-sm">
                    <p>{SITE_CONFIG.address.street}</p>
                    <p>{SITE_CONFIG.address.city}</p>
                    <p>{SITE_CONFIG.address.region}</p>
                    <br />
                    <p>{SITE_CONFIG.address.country}</p>
                  </address>
                </div>
              </div>
            </FadeIn>

            {/* Socials */}
            <FadeIn delay={0.2}>
              <p className="text-xs text-[#444] uppercase tracking-widest mb-4">Follow</p>
              <div className="flex gap-3">
                {[
                  { Icon: Twitter, href: "#", label: "Twitter" },
                  { Icon: Instagram, href: "#", label: "Instagram" },
                  { Icon: Facebook, href: "#", label: "Facebook" },
                ].map(({ Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label}
                    className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#555] hover:text-[#ecb221] hover:border-[#ecb221] transition-all duration-300">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: form */}
          <FadeIn delay={0.25}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
