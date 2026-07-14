import Image from "next/image";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { LinkButton } from "./link-button";
import { Reveal } from "./reveal";

export function CraftBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[440px] w-full sm:min-h-[520px]">
        <Image
          src="/images/boots-street.jpg"
          alt="Leather boots worn on a Toronto street"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* oxblood-tinted scrim for legibility + brand warmth */}
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/70 to-ink/30"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_50%,rgba(123,44,38,0.45),transparent_60%)]"
        />

        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8">
            <Reveal className="max-w-xl">
              <span className="inline-flex items-center gap-2 font-heading text-xs font-medium uppercase tracking-[0.16em] text-cream/75">
                <span className="h-px w-6 bg-cream/50" />
                Craftsmanship you can trust
              </span>
              <h2 className="mt-4 font-heading text-[clamp(2rem,4.6vw,3.2rem)] font-semibold uppercase leading-[1.03] tracking-[-0.005em] text-cream text-balance">
                Real repairs, right on the{" "}
                <span className="text-[#e6b88a]">Danforth</span>
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/80">
                A family-run shop the neighbourhood trusts to bring their favourite
                shoes, boots and leather goods back to life — honestly and by hand.
              </p>
              <LinkButton
                href={SITE.phoneHref}
                size="lg"
                className="mt-7 h-13 bg-cream px-7 font-heading text-base uppercase tracking-wide text-primary transition-transform hover:-translate-y-0.5 hover:bg-cream/90"
              >
                <Phone className="size-4.5" />
                Call {SITE.phoneDisplay}
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
