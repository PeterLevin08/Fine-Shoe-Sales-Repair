import {
  Footprints,
  Hammer,
  Layers,
  Ruler,
  Wrench,
  Minus,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { RevealGroup, RevealItem, Reveal } from "./reveal";
import { LinkButton } from "./link-button";

const ICONS: Record<string, LucideIcon> = {
  Footprints,
  Hammer,
  Layers,
  Ruler,
  Wrench,
  Minus,
  ShoppingBag,
  Sparkles,
};

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Shoe &amp; boot repair for every{" "}
              <span className="text-primary">step</span>
            </>
          }
          intro="From a quick heel tip to a full restoration, every repair is done in-house with proper materials and decades of experience."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon] ?? Wrench;
            return (
              <RevealItem key={s.title}>
                <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_50px_-30px_rgba(90,58,42,0.6)]">
                  <span className="grid size-12 place-items-center rounded-xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold uppercase leading-tight tracking-wide text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-border bg-secondary/50 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="max-w-xl text-lg text-foreground">
            <span className="font-semibold">Not sure if it can be fixed?</span>{" "}
            Bring it in or give us a call — chances are, we can help.
          </p>
          <LinkButton
            href={SITE.phoneHref}
            size="lg"
            className="h-12 shrink-0 px-6 font-heading uppercase tracking-wide"
          >
            Call {SITE.phoneDisplay}
            <ArrowRight className="size-4" />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
