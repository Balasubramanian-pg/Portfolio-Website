import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Animated 1px cobalt beam orbiting a pill or container border.
 */
export function BorderBeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        className
      )}
    >
      <div
        className="animate-border-beam absolute -inset-[120%] opacity-85"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg 295deg, #7d39eb 325deg, #c6ff33 345deg, transparent 360deg)",
        }}
      />
      <div className="absolute inset-[1px] rounded-[inherit] bg-[#09090b]" />
    </div>
  );
}

/**
 * Solaris animate-shine border wrapper used around the Hero browser preview mockup.
 */
export function ShineBorderFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative rounded-2xl p-[1.5px]", className)}>
      <div
        aria-hidden="true"
        className="motion-safe:animate-shine pointer-events-none absolute inset-0 rounded-2xl opacity-75"
        style={{
          backgroundImage:
            "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(125,57,235,0.85) 35%, rgba(198,255,51,0.75) 50%, rgba(125,57,235,0.75) 65%, rgba(255,255,255,0.12) 100%)",
        }}
      />
      <div className="relative overflow-hidden rounded-[14.5px] bg-[#0e0e11]">
        {children}
      </div>
    </div>
  );
}
