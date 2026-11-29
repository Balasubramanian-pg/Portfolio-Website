"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  innerClassName?: string;
}

/**
 * Solaris signature pointer-tracking spotlight card:
 * 1px outer radial #6EA8FF/#0065FC border glow + #151418 inner hover wash.
 */
export function SpotlightCard({
  children,
  className,
  innerClassName,
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative rounded-2xl p-[1px] bg-white/[0.09] transition-colors duration-300",
        className
      )}
      {...props}
    >
      {/* Pointer-tracking 1px violet-to-lime border glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), #c6ff33, #7d39eb 48%, transparent 80%)",
        }}
      />

      {/* Inner black surface */}
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[15px] bg-[#08080a]",
          innerClassName
        )}
      >
        {/* Subtle violet inner radial wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(125, 57, 235, 0.14), rgba(17, 15, 23, 0.92) 60%, transparent 100%)",
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
