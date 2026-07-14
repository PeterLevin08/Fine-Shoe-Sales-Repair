import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      <span className="inline-flex items-center gap-2 font-heading text-xs font-medium uppercase tracking-[0.16em] text-primary">
        <span className="h-px w-6 bg-primary/50" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-heading text-[clamp(2rem,4.4vw,3.1rem)] font-semibold uppercase leading-[1.02] tracking-[-0.005em] text-ink text-balance">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</p>
      )}
    </Reveal>
  );
}
