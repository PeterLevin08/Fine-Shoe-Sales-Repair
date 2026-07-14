import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm",
        className,
      )}
      aria-hidden="true"
    >
      {/* Boot / cobbler mark */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[58%] w-[58%]"
      >
        <path d="M2 17c0-1 .5-2 2-2 2 0 3-2 5-2s3 2 6 2c2.5 0 5 .8 7 2H2z" />
        <path d="M2 17v2h20v-1" />
        <path d="M4 15V7c0-1 1-2 2-2s2 1 2 2v6" />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <a
      href="#top"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${SITE.name} — home`}
    >
      <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="leading-none">
        <span
          className={cn(
            "block font-heading text-[15px] font-semibold uppercase tracking-[0.06em]",
            onDark ? "text-cream" : "text-ink",
          )}
        >
          Fine Shoe Sales &amp; Repair
        </span>
        <span
          className={cn(
            "mt-1 block text-[10px] font-medium uppercase tracking-[0.18em]",
            onDark ? "text-[#e6b88a]" : "text-primary",
          )}
        >
          Est. on the Danforth
        </span>
      </span>
    </a>
  );
}
