"use client";

import * as React from "react";
import { IconCheck, IconCopy, IconMail, IconMapPin, IconSend } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROFILE } from "@/data/profile";

export function ContactModal({
  open,
  onOpenChange,
  initialScope,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialScope?: string;
}) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [scope, setScope] = React.useState(initialScope || "BI Consulting");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "submitting" | "sent" | "mailto">("idle");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (initialScope) setScope(initialScope);
  }, [initialScope]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (endpoint) {
      try {
        setStatus("submitting");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, scope, message }),
        });
        if (res.ok) {
          setStatus("sent");
          setName("");
          setEmail("");
          setMessage("");
          return;
        }
      } catch {
        // Fallback to mailto below
      }
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${scope} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nScope: ${scope}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Initiate Collaboration</DialogTitle>
          <DialogDescription>
            Share your data architecture goals, reporting audit needs, or
            consulting timeline.
          </DialogDescription>
        </DialogHeader>

        {/* Direct Details Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <IconMail className="size-4 text-[#6ea8ff]" />
            <span className="text-white">{PROFILE.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1 text-muted-foreground sm:inline-flex">
              <IconMapPin className="size-3.5" />
              {PROFILE.location}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              {copied ? (
                <>
                  <IconCheck className="size-3 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <IconCopy className="size-3" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {status === "sent" ? (
          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
            <p className="text-sm font-medium text-white">
              Message received! Thank you for reaching out.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              I will respond shortly via {PROFILE.email}.
            </p>
            <Button
              size="sm"
              className="mt-4"
              onClick={() => {
                setStatus("idle");
                onOpenChange(false);
              }}
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="h-10 w-full rounded-xl border border-input bg-[#171717] px-3 text-sm text-white placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="h-10 w-full rounded-xl border border-input bg-[#171717] px-3 text-sm text-white placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Engagement Focus
              </label>
              <input
                type="text"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="h-10 w-full rounded-xl border border-input bg-[#171717] px-3 text-sm text-white focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Project Scope / Message
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your Power BI, SQL warehousing, or analytics strategy challenge..."
                className="w-full rounded-xl border border-input bg-[#171717] p-3 text-sm text-white placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>

            {status === "mailto" && (
              <p className="text-xs text-[#90c5ff]">
                Your default mail client has been opened with a pre-filled draft
                to {PROFILE.email}.
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={status === "submitting"}>
                <IconSend className="size-4" />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
