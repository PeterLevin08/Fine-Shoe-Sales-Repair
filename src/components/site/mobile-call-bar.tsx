"use client";

import { useEffect, useState } from "react";
import { Phone, Navigation } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileCallBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-border bg-cream/95 backdrop-blur-md transition-transform duration-300 lg:hidden",
        "pb-[env(safe-area-inset-bottom)]",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex gap-2.5 px-4 py-3">
        <a
          href={SITE.phoneHref}
          className="flex h-12 flex-[1.6] items-center justify-center gap-2 rounded-xl bg-primary font-heading text-[15px] uppercase tracking-wide text-primary-foreground shadow-sm active:scale-[0.98]"
        >
          <Phone className="size-4.5" />
          Call now
        </a>
        <a
          href={SITE.mapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-card font-heading text-[15px] uppercase tracking-wide text-primary active:scale-[0.98]"
        >
          <Navigation className="size-4.5" />
          Map
        </a>
      </div>
    </div>
  );
}
