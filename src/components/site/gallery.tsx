import Image from "next/image";
import { SectionHeading } from "./section-heading";
import { RevealGroup, RevealItem } from "./reveal";

type Tile = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  className: string;
  sizes: string;
};

const TILES: Tile[] = [
  {
    src: "/images/boots-dark.jpg",
    alt: "Restored dark brown leather boots",
    label: "Boot & shoe resoling",
    caption: "New soles & heel rebuilds",
    className: "sm:col-span-2 sm:row-span-2",
    sizes: "(max-width: 640px) 100vw, 50vw",
  },
  {
    src: "/images/boots-work.jpg",
    alt: "Worn leather work boots being laced up",
    label: "Heel tips & rebuilds",
    caption: "Good for years more wear",
    className: "",
    sizes: "(max-width: 640px) 50vw, 25vw",
  },
  {
    src: "/images/handbag.jpg",
    alt: "Tan leather handbag repaired at the shop",
    label: "Bags & purse straps",
    caption: "Straps, clasps & seams",
    className: "",
    sizes: "(max-width: 640px) 50vw, 25vw",
  },
  {
    src: "/images/ankle-boots.jpg",
    alt: "Tan leather ankle boots with a stacked heel",
    label: "Boot stretching",
    caption: "A comfortable, custom fit",
    className: "",
    sizes: "(max-width: 640px) 50vw, 25vw",
  },
  {
    src: "/images/boots-cream.jpg",
    alt: "Cream leather heeled boots",
    label: "Leather care",
    caption: "Cleaned & conditioned",
    className: "",
    sizes: "(max-width: 640px) 50vw, 25vw",
  },
  {
    src: "/images/dress-shoes.jpg",
    alt: "Polished brown monk-strap dress shoes",
    label: "Shined & finished",
    caption: "Mirror-finish polishing",
    className: "sm:col-span-2",
    sizes: "(max-width: 640px) 100vw, 50vw",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The workshop"
          title={
            <>
              Work we&apos;re <span className="text-primary">proud of</span>
            </>
          }
          intro="A look at the kind of repairs and restorations that come through the shop every week."
        />

        <RevealGroup className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4">
          {TILES.map((t) => (
            <RevealItem key={t.label} className={t.className}>
              <figure className="group relative h-full w-full overflow-hidden rounded-2xl border border-border bg-ink">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes={t.sizes}
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                {/* legibility gradient */}
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block font-heading text-lg font-semibold uppercase leading-tight tracking-wide text-cream">
                    {t.label}
                  </span>
                  <span className="mt-0.5 block text-sm text-cream/75">{t.caption}</span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Photos are illustrative — real workshop photography can be swapped in anytime.
        </p>
      </div>
    </section>
  );
}
