import { Phone, MapPin, Navigation, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { HoursCard } from "./hours-card";
import { Reveal } from "./reveal";
import { LinkButton } from "./link-button";

export function Visit() {
  return (
    <section id="visit" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Find us"
          title={
            <>
              Drop by the shop on the{" "}
              <span className="text-primary">Danforth</span>
            </>
          }
          intro="Walk-ins are always welcome. Free street parking nearby and steps from Chester and Pape stations."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Left: details */}
          <Reveal className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={SITE.phoneHref}
                className="group flex items-start gap-3.5 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block font-heading text-xs uppercase tracking-widest text-muted-foreground">
                    Call
                  </span>
                  <span className="mt-0.5 block font-heading text-lg font-semibold text-foreground group-hover:text-primary">
                    {SITE.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block font-heading text-xs uppercase tracking-widest text-muted-foreground">
                    Address
                  </span>
                  <span className="mt-0.5 block text-[15px] font-medium leading-snug text-foreground group-hover:text-primary">
                    {SITE.address.street}, {SITE.address.city}
                    <br />
                    {SITE.address.region} {SITE.address.postal}
                  </span>
                </span>
              </a>
            </div>

            <HoursCard />

            <div className="flex flex-col gap-3 sm:flex-row">
              <LinkButton
                href={SITE.phoneHref}
                size="lg"
                className="h-12 flex-1 font-heading uppercase tracking-wide"
              >
                <Phone className="size-4" />
                Call the shop
              </LinkButton>
              <LinkButton
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="h-12 flex-1 font-heading uppercase tracking-wide"
              >
                <Navigation className="size-4" />
                Directions
              </LinkButton>
            </div>
          </Reveal>

          {/* Right: map (with graceful fallback behind the iframe) */}
          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-border shadow-[0_24px_60px_-34px_rgba(90,58,42,0.55)]">
              {/* Fallback shown if the embed can't load */}
              <a
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-secondary/60 p-6 text-center"
              >
                <MapPin className="size-8 text-primary" />
                <span className="font-heading text-lg font-semibold uppercase tracking-wide text-foreground">
                  {SITE.address.street}
                </span>
                <span className="text-sm text-muted-foreground">
                  {SITE.address.city}, {SITE.address.region} {SITE.address.postal} — open in Google Maps
                </span>
              </a>
              <iframe
                title={`Map to ${SITE.name}`}
                src={SITE.mapsEmbed}
                className="absolute inset-0 size-full grayscale-[0.15]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
