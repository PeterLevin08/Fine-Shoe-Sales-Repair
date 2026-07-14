import { Phone, MapPin, Clock } from "lucide-react";
import { SITE, NAV, HOURS } from "@/lib/site";
import { fmt } from "@/lib/hours";
import { LogoMark } from "./logo";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="size-11" />
              <span className="font-heading text-base font-semibold uppercase tracking-[0.05em] text-foreground">
                Fine Shoe Sales &amp; Repair
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              A trusted Toronto cobbler on the Danforth — resoling, heel tips, leather
              repair and more, crafted by hand.
            </p>
            <a
              href={SITE.phoneHref}
              className="mt-5 inline-flex items-center gap-2 font-heading text-lg font-semibold uppercase tracking-wide text-primary transition-colors hover:text-oxblood-dark"
            >
              <Phone className="size-4.5" />
              {SITE.phoneDisplay}
            </a>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-[15px] text-foreground/80 transition-colors hover:text-primary"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & address */}
          <div>
            <h3 className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.16em] text-muted-foreground">
              <Clock className="size-3.5" /> Hours
            </h3>
            <ul className="mt-4 space-y-1.5 text-[15px]">
              {HOURS.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-foreground/80">
                  <span>{h.short}</span>
                  <span className={h.open ? "" : "text-muted-foreground"}>
                    {h.open && h.close ? `${fmt(h.open)} – ${fmt(h.close)}` : "Closed"}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={SITE.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-start gap-2 text-[15px] text-foreground/80 transition-colors hover:text-primary"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postal}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>845 Danforth Ave · Toronto, ON</p>
        </div>
      </div>
    </footer>
  );
}
