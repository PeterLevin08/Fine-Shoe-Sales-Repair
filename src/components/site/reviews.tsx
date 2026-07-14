import { Star, Quote } from "lucide-react";
import { REVIEWS } from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { RevealGroup, RevealItem } from "./reveal";

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 border-y border-border bg-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Neighbourhood favourite"
            title={
              <>
                What customers <span className="text-primary">say</span>
              </>
            }
          />
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <span className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-gold text-gold" />
              ))}
            </span>
            <span className="text-sm leading-tight">
              <strong className="block font-heading text-base font-semibold text-foreground">
                Highly rated
              </strong>
              <span className="text-muted-foreground">by Danforth locals</span>
            </span>
          </div>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.slice(0, 3).map((r) => (
            <RevealItem key={r.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-32px_rgba(90,58,42,0.55)]">
                <Quote className="size-7 text-primary/25" aria-hidden />
                <blockquote className="mt-3 flex-1 text-[15.5px] leading-relaxed text-card-foreground">
                  “{r.quote}”
                </blockquote>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <figcaption>
                    <span className="block font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
                      {r.name}
                    </span>
                    <span className="block text-[13px] text-muted-foreground">
                      {r.detail} · {r.when}
                    </span>
                  </figcaption>
                  <span className="flex" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-gold text-gold" />
                    ))}
                  </span>
                </div>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-6 text-sm text-muted-foreground">
          Reviews from our Google Business Profile.
        </p>
      </div>
    </section>
  );
}
