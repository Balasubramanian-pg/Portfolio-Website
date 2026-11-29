"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  accentText?: string;
  suffixText?: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  accentClassName?: string;
  delay?: number;
}

/**
 * Word-by-word opacity & blur reveal matching Solaris headings.
 */
export function BlurText({
  text,
  accentText,
  suffixText,
  as = "h2",
  className,
  accentClassName = "text-primary",
  delay = 0,
}: BlurTextProps) {
  const Tag = motion[as];

  const segments: Array<{ word: string; accent: boolean }> = [];
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .forEach((word) => segments.push({ word, accent: false }));

  if (accentText) {
    accentText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => segments.push({ word, accent: true }));
  }

  if (suffixText) {
    suffixText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => segments.push({ word, accent: false }));
  }

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={cn(className)}
    >
      {segments.map((seg, idx) => (
        <React.Fragment key={`${seg.word}-${idx}`}>
          <motion.span
            variants={{
              hidden: { opacity: 0, filter: "blur(8px)", y: 8 },
              visible: {
                opacity: 1,
                filter: "blur(0px)",
                y: 0,
                transition: {
                  duration: 0.42,
                  delay: delay + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className={cn("inline-block", seg.accent && accentClassName)}
          >
            {seg.word}
          </motion.span>
          {idx < segments.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}
