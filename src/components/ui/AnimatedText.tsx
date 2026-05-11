"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  once?: boolean;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

export function AnimatedText({
  text,
  className,
  style,
  delay = 0,
  once = true,
  tag: Tag = "h2",
}: AnimatedTextProps) {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.06, delayChildren: delay },
    },
  };

  const child = {
    hidden: { opacity: 0, y: "100%", rotateX: 15 },
    visible: {
      opacity: 1,
      y: "0%",
      rotateX: 0,
      transition: { duration: 0.7, ease: [0.43, 0.195, 0.02, 1] },
    },
  };

  return (
    <motion.div
      className="overflow-hidden"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
    >
      <Tag className={cn("flex flex-wrap gap-x-[0.25em]", className)} style={style}>
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span className="inline-block" variants={child}>
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  once?: boolean;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.7,
  once = true,
}: FadeInProps) {
  const dirMap = {
    up: { y: 30 },
    down: { y: -30 },
    left: { x: 30 },
    right: { x: -30 },
    none: {},
  };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...dirMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once }}
      transition={{ duration, delay, ease: [0.43, 0.195, 0.02, 1] }}
    >
      {children}
    </motion.div>
  );
}
