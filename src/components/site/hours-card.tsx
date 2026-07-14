"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { HOURS, SITE } from "@/lib/site";
import { fmt } from "@/lib/hours";
import { OpenBadge, OpenStatusDetail } from "./open-badge";
import { cn } from "@/lib/utils";

// Group consecutive identical schedules for a compact display
function useTorontoDayIndex() {
  const [idx, setIdx] = useState<number | null>(null);
  useEffect(() => {
    const wd = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Toronto",
      weekday: "short",
    }).format(new Date());
    setIdx(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd));
  }, []);
  return idx;
}

const ROWS: { label: string; days: number[]; value: string }[] = [
  { label: "Tue – Fri", days: [2, 3, 4, 5], value: `${fmt(HOURS[2].open!)} – ${fmt(HOURS[2].close!)}` },
  { label: "Saturday", days: [6], value: `${fmt(HOURS[6].open!)} – ${fmt(HOURS[6].close!)}` },
  { label: "Sun – Mon", days: [0, 1], value: "Closed" },
];

export function HoursCard({ className }: { className?: string }) {
  const todayIdx = useTorontoDayIndex();

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-[0_24px_60px_-30px_rgba(90,58,42,0.55)] sm:p-7",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-sm uppercase tracking-[0.14em] text-primary">
          Store Hours
        </h3>
        <OpenBadge />
      </div>

      <dl className="mt-5 space-y-3">
        {ROWS.map((row) => {
          const isToday = todayIdx !== null && row.days.includes(todayIdx);
          return (
            <div
              key={row.label}
              className={cn(
                "flex items-center justify-between gap-4 rounded-lg px-2 py-1.5 text-[15px] transition-colors",
                isToday
                  ? "bg-secondary/70 font-semibold text-foreground"
                  : "text-card-foreground",
              )}
            >
              <dt className="flex items-center gap-2">
                {row.label}
                {isToday && (
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                    Today
                  </span>
                )}
              </dt>
              <dd className={cn(row.value === "Closed" && "text-muted-foreground")}>
                {row.value}
              </dd>
            </div>
          );
        })}
      </dl>

      <OpenStatusDetail className="mt-4 block text-sm font-medium text-primary" />

      <a
        href={SITE.mapsDirections}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-5 flex items-start gap-2.5 border-t border-border pt-5 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>
          {SITE.address.street}
          <br />
          {SITE.address.city}, {SITE.address.region} {SITE.address.postal}
        </span>
      </a>
    </div>
  );
}
