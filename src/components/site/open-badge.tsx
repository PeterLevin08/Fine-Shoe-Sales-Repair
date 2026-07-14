"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";

export function OpenBadge({ className }: { className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    setStatus(getOpenStatus());
    const id = setInterval(() => setStatus(getOpenStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  // Reserve space to avoid layout shift before hydration
  if (!status) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
          "bg-muted text-muted-foreground",
          className,
        )}
        aria-hidden="true"
      >
        <span className="size-1.5 rounded-full bg-muted-foreground/50" />
        Hours
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        status.isOpen
          ? "bg-[#dff0e0] text-[#256b34]"
          : "bg-[#f3e4d4] text-[#8a4a1a]",
        className,
      )}
      role="status"
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          status.isOpen ? "bg-[#2f8b41]" : "bg-[#b8702e]",
        )}
      />
      {status.label}
    </span>
  );
}

export function OpenStatusDetail({ className }: { className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    setStatus(getOpenStatus());
    const id = setInterval(() => setStatus(getOpenStatus()), 60_000);
    return () => clearInterval(id);
  }, []);
  if (!status?.detail) return null;
  return <span className={className}>{status.detail}</span>;
}
