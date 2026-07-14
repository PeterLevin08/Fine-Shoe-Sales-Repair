import { PROCESS } from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { RevealGroup, RevealItem } from "./reveal";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-y border-border bg-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Simple, honest, <span className="text-primary">done right</span>
            </>
          }
          intro="No appointments, no upselling — just straightforward repairs from a cobbler who cares about the work."
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <RevealItem key={p.step} className="relative">
              {/* connector */}
              {i < PROCESS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-8 top-8 hidden h-px w-[calc(100%-2rem)] translate-x-8 bg-gradient-to-r from-primary/40 to-transparent lg:block"
                />
              )}
              <div className="flex size-16 items-center justify-center rounded-2xl border border-primary/20 bg-secondary font-heading text-2xl font-semibold text-primary">
                {p.step}
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold uppercase tracking-wide text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
