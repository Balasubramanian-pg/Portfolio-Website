"use client";

import * as React from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { BlurText } from "@/components/effects/blur-text";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/profile";

export function BottomCtaSection({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <BlurText
          as="h2"
          text="Turn messy data into"
          accentText="executive clarity"
          suffixText="today."
          className="text-4xl font-semibold tracking-tight text-white md:text-5xl"
        />
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground lg:text-base">
          Open for business intelligence consulting contracts, reporting audits,
          and strategic data leadership opportunities globally.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" onClick={onOpenContact}>
            Send a Message
          </Button>
          <Button size="lg" variant="outline" onClick={handleCopyEmail}>
            {copied ? (
              <>
                <IconCheck className="size-4 text-emerald-400" />
                Copied {PROFILE.email}
              </>
            ) : (
              <>
                <IconCopy className="size-4" />
                {PROFILE.email}
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}
