import { MapPin, Clock, Hammer, HeartHandshake } from "lucide-react";
import { RevealGroup, RevealItem } from "./reveal";

const ITEMS = [
  { icon: Hammer, label: "Repaired by hand", detail: "In-house craftsmanship" },
  { icon: MapPin, label: "On the Danforth", detail: "845 Danforth Ave" },
  { icon: Clock, label: "Walk-ins welcome", detail: "No appointment needed" },
  { icon: HeartHandshake, label: "Honest pricing", detail: "Quotes up front" },
];

export function TrustBar() {
  return (
    <section className="border-y border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <RevealGroup className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
          {ITEMS.map((it) => (
            <RevealItem key={it.label} className="flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <it.icon className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
                  {it.label}
                </span>
                <span className="block text-[13px] text-muted-foreground">{it.detail}</span>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
