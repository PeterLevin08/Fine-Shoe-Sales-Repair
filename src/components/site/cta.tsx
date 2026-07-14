import { Phone, Clock } from "lucide-react";
import { SITE } from "@/lib/site";
import { LinkButton } from "./link-button";
import { Reveal } from "./reveal";
import { OpenStatusDetail } from "./open-badge";

export function CTA() {
  return (
    <section className="px-5 py-8 sm:px-8 sm:py-12">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* decorative */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10),transparent_65%)]" />
            <div className="absolute -bottom-24 -right-10 size-80 rounded-full bg-[radial-gradient(circle,rgba(192,135,62,0.22),transparent_65%)]" />
          </div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 font-heading text-xs font-medium uppercase tracking-[0.18em] text-cream/75">
              <Clock className="size-3.5" />
              <OpenStatusDetail />
            </span>
            <h2 className="mx-auto mt-4 max-w-3xl font-heading text-[clamp(2rem,5vw,3.4rem)] font-semibold uppercase leading-[1.02] tracking-[-0.005em] text-cream text-balance">
              Give your shoes the repair they deserve
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
              Call the shop for a quick, honest quote — or just walk in. We&apos;ll take good care of them.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <LinkButton
                href={SITE.phoneHref}
                size="lg"
                className="h-14 bg-cream px-8 font-heading text-base uppercase tracking-wide text-primary shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-cream/90"
              >
                <Phone className="size-5" />
                {SITE.phoneDisplay}
              </LinkButton>
              <LinkButton
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="h-14 border-[1.5px] border-cream/40 bg-transparent px-8 font-heading text-base uppercase tracking-wide text-cream hover:bg-cream/10 hover:text-cream"
              >
                Get Directions
              </LinkButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
