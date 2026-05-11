"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn, AnimatedText } from "@/components/ui/AnimatedText";

export function AuthorSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <AnimatedText
          text="This is how it all started…"
          tag="h2"
          className="font-display font-medium text-[#f0ece4] mb-8"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.025em" }}
        />

        {/* First paragraph */}
        <FadeIn delay={0.1} className="mb-6">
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

        {/* Second paragraph */}
        <FadeIn delay={0.2} className="mb-12">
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
          <div className="flex items-center gap-5 pt-8 border-t border-[rgba(255,255,255,0.06)]">
            {/* Avatar */}
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-[#1a1a1a] border border-[rgba(255,255,255,0.08)]">
              {/* Placeholder avatar with initials */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-lg font-medium text-[#ecb221]">PJ</span>
              </div>
            </div>

            <div>
              <p
                className="font-display text-lg font-medium text-[#f0ece4]"
                style={{ letterSpacing: "-0.01em" }}
              >
                Peter Johnson
              </p>
              <p className="text-sm text-[#555] mt-0.5">Writer And Journalist</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
