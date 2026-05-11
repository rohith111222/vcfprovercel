import type { Metadata } from "next";
import { FadeIn, AnimatedText } from "@/components/ui/AnimatedText";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_CONFIG.author.name}, Writer And Journalist behind ${SITE_CONFIG.name}.`,
};

const sectionLinks = [
  { label: "Why I write", href: "#why" },
  { label: "My Experience", href: "#experience" },
  { label: "My Journey", href: "#journey" },
  { label: "My Goals", href: "#goals" },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">

        {/* Breadcrumb label */}
        <FadeIn className="mb-3">
          <span className="text-xs font-medium text-[#ecb221] uppercase tracking-[0.2em]">
            About
          </span>
        </FadeIn>

        {/* Title */}
        <AnimatedText
          text="This is how it all started…"
          tag="h1"
          className="font-display font-medium text-[#f0ece4] mb-8"
          style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", letterSpacing: "-0.03em" }}
        />

        {/* Inline nav */}
        <FadeIn delay={0.15} className="mb-12">
          <nav className="flex flex-wrap gap-4">
            {sectionLinks.map(({ label, href }) => (
              <a key={label} href={href} className="text-sm text-[#555] hover:text-[#ecb221] transition-colors duration-300 link-hover">
                {label}
              </a>
            ))}
          </nav>
        </FadeIn>

        <div className="w-full h-px bg-[rgba(255,255,255,0.06)] mb-12" />

        {/* Body */}
        <FadeIn delay={0.2} className="mb-8">
          <p className="text-[#666] leading-[1.9] text-base sm:text-[1.05rem]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sed fringilla
            velit, eget pulvinar lacus. Nulla risus nunc, accumsan eget eros eu, finibus
            efficitur leo. Fusce eget vehicula est, ac auctor augue. Praesent tincidunt non
            nulla eu aliquet. Mauris libero nisl, pellentesque et consectetur vitae, pulvinar
            eget massa. Quisque non pharetra ex. Nam quis ipsum luctus, consectetur elit nec,
            interdum justo. Vivamus ac cursus purus. Pellentesque in justo mauris. Vivamus
            vitae imperdiet nisl. Ut eget leo sollicitudin, rutrum est id, sagittis turpis.
          </p>
        </FadeIn>

        <FadeIn delay={0.25} className="mb-14">
          <p className="text-[#666] leading-[1.9] text-base sm:text-[1.05rem]">
            Quisque iaculis rhoncus sem et elementum. Nullam non ante consequat, aliquet
            sapien at, tincidunt elit. Aliquam pharetra lobortis lorem, ac scelerisque metus
            pretium quis. Maecenas vitae dui vel tellus viverra tincidunt in et quam. Aliquam
            sed urna id lacus tempor mollis vel nec nisi. Phasellus sed urna nec ligula egestas
            accumsan sed eu ante. Mauris sit amet nisi lorem. Curabitur feugiat ante sed eros
            tincidunt, ac facilisis enim iaculis. Nulla sodales ac lectus sit amet dictum. In
            volutpat urna vel leo egestas sagittis. Praesent ornare vulputate massa, non
            bibendum libero egestas in. Suspendisse semper, ante et faucibus aliquam, risus
            ligula bibendum eros, id varius lacus eros nec leo. Sed sit amet nibh in lorem
            ornare congue. Mauris nec massa auctor, interdum erat vitae, tristique tortor.
            Aliquam accumsan nec velit ut volutpat.
          </p>
        </FadeIn>

        {/* Author card */}
        <FadeIn delay={0.3}>
          <div className="flex items-center gap-5 p-6 rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)]">
            <div className="w-16 h-16 rounded-full bg-[#1a1a1a] border border-[rgba(255,255,255,0.08)] flex items-center justify-center flex-shrink-0">
              <span className="font-display text-xl font-medium text-[#ecb221]">PJ</span>
            </div>
            <div>
              <p className="font-display text-xl font-medium text-[#f0ece4]" style={{ letterSpacing: "-0.01em" }}>
                Peter Johnson
              </p>
              <p className="text-sm text-[#555] mt-1">Writer And Journalist</p>
            </div>
          </div>
        </FadeIn>

        {/* Sections */}
        {[
          { id: "why", title: "Why I write", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sed fringilla velit, eget pulvinar lacus. Nulla risus nunc, accumsan eget eros eu, finibus efficitur leo." },
          { id: "experience", title: "My Experience", body: "Quisque iaculis rhoncus sem et elementum. Nullam non ante consequat, aliquet sapien at, tincidunt elit. Aliquam pharetra lobortis lorem, ac scelerisque metus pretium quis." },
          { id: "journey", title: "My Journey", body: "Maecenas vitae dui vel tellus viverra tincidunt in et quam. Aliquam sed urna id lacus tempor mollis vel nec nisi. Phasellus sed urna nec ligula egestas accumsan sed eu ante." },
          { id: "goals", title: "My Goals", body: "Mauris sit amet nisi lorem. Curabitur feugiat ante sed eros tincidunt, ac facilisis enim iaculis. Nulla sodales ac lectus sit amet dictum. In volutpat urna vel leo egestas sagittis." },
        ].map(({ id, title, body }, i) => (
          <FadeIn key={id} delay={0.1 * i} className="mt-14 pt-14 border-t border-[rgba(255,255,255,0.06)]">
            <h2 id={id} className="font-display font-medium text-[#f0ece4] mb-5" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", letterSpacing: "-0.02em" }}>
              {title}
            </h2>
            <p className="text-[#666] leading-[1.9] text-base sm:text-[1.05rem]">{body}</p>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
