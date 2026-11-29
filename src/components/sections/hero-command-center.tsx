"use client";

import * as React from "react";
import {
  IconExternalLink,
  IconHandClick,
  IconMaximize,
  IconMinimize,
  IconRefresh,
} from "@tabler/icons-react";
import { ShineBorderFrame } from "@/components/effects/border-beam";
import { cn } from "@/lib/utils";

const HCP_APP_URL = "https://hcp-segmentation.vercel.app/";

/**
 * Embeds the live HCP Segmentation web application inside Solaris's
 * Hero Browser Frame with full internal scrolling, lazy loading,
 * desktop scale toggle, and mobile scroll-trap protection.
 */
export function HeroCommandCenter() {
  const [loaded, setLoaded] = React.useState(false);
  const [desktopScale, setDesktopScale] = React.useState(false);
  const [mobileInteractive, setMobileInteractive] = React.useState(false);
  const [reloadKey, setReloadKey] = React.useState(0);

  return (
    <ShineBorderFrame className="mx-auto mt-12 w-full max-w-5xl shadow-[0_24px_80px_rgba(125,57,235,0.22)]">
      {/* Browser Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#101014] px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>

        {/* Address Bar */}
        <div className="flex items-center gap-2 rounded-md border border-white/10 bg-black/50 px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-[#c6ff33]" />
          <span>hcp-segmentation.vercel.app</span>
        </div>

        {/* Frame Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setLoaded(false);
              setReloadKey((k) => k + 1);
            }}
            title="Reload embedded app"
            aria-label="Reload embedded app"
            className="inline-flex size-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors hover:text-white cursor-pointer"
          >
            <IconRefresh className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setDesktopScale((prev) => !prev)}
            title={desktopScale ? "Switch to 100% native fit" : "Fit wide 1440px desktop view"}
            className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-white md:inline-flex cursor-pointer"
          >
            {desktopScale ? (
              <>
                <IconMinimize className="size-3.5 text-[#c6ff33]" />
                100%
              </>
            ) : (
              <>
                <IconMaximize className="size-3.5 text-[#c4a5ff]" />
                Fit 75%
              </>
            )}
          </button>

          <a
            href={HCP_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-primary/20 px-2.5 py-1 font-mono text-[11px] text-[#c4a5ff] transition-colors hover:bg-primary hover:text-white"
          >
            <span className="hidden sm:inline">Open App</span>
            <IconExternalLink className="size-3.5" />
          </a>
        </div>
      </div>

      {/* Scrollable Embedded App Container */}
      <div className="relative h-[520px] w-full overflow-hidden bg-[#08080a] sm:h-[600px] lg:h-[640px]">
        {/* Initial Loading Skeleton */}
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#08080a] text-center">
            <div className="size-7 animate-spin rounded-full border-2 border-primary/30 border-t-[#c6ff33]" />
            <p className="font-mono text-xs text-muted-foreground">
              Loading live app · hcp-segmentation.vercel.app
            </p>
          </div>
        )}

        {/* Mobile Scroll-Trap Guard Overlay */}
        {!mobileInteractive && (
          <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center px-4 md:hidden">
            <button
              type="button"
              onClick={() => setMobileInteractive(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#c6ff33]/40 bg-black/85 px-4 py-2 font-mono text-xs text-[#c6ff33] shadow-lg backdrop-blur-md cursor-pointer"
            >
              <IconHandClick className="size-3.5" />
              Tap to scroll &amp; interact inside app
            </button>
          </div>
        )}

        {mobileInteractive && (
          <div className="absolute right-3 top-3 z-20 md:hidden">
            <button
              type="button"
              onClick={() => setMobileInteractive(false)}
              className="rounded-full border border-white/20 bg-black/85 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md cursor-pointer"
            >
              Done interacting
            </button>
          </div>
        )}

        {/* Embedded App Iframe */}
        <div
          className={cn(
            "h-full w-full origin-top-left transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0",
            desktopScale && "md:h-[133.333%] md:w-[133.333%] md:scale-75"
          )}
        >
          <iframe
            key={reloadKey}
            src={HCP_APP_URL}
            title="HCP Segmentation Live Application"
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={cn(
              "h-full w-full border-0 overscroll-contain",
              !mobileInteractive && "pointer-events-none md:pointer-events-auto"
            )}
            allow="clipboard-write"
          />
        </div>
      </div>
    </ShineBorderFrame>
  );
}
