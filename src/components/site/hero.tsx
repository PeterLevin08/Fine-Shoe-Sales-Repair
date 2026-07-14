"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Phone, MapPin } from "lucide-react";
import { LinkButton } from "./link-button";
import { OpenBadge, OpenStatusDetail } from "./open-badge";
import { SITE } from "@/lib/site";

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[640px] flex-col justify-end overflow-hidden lg:min-h-[92svh]"
    >
      {/* Background photo */}
      <Image
        src="/images/chukka-boots.jpg"
        alt="Handcrafted leather boots resting on a wooden floor"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Legibility scrims */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/15 to-ink/92"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_95%_at_0%_100%,rgba(123,44,38,0.5),transparent_58%)]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2.5 font-heading text-xs font-medium uppercase tracking-[0.18em] text-[#e6b88a]"
          >
            <span className="h-px w-7 bg-[#e6b88a]/70" />
            {SITE.tagline}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 font-heading text-[clamp(2.9rem,7vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-[0.003em] text-cream text-balance [text-shadow:0_2px_30px_rgba(20,12,8,0.5)]"
          >
            Fine Shoe Sales <span className="text-[#e6b88a]">&amp;</span> Repair
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85"
          >
            Expert shoe &amp; boot repair on the Danforth — resoling, heel tips,
            leather repair and boot stretching, all crafted by hand in Toronto.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3.5">
            <LinkButton
              href={SITE.phoneHref}
              size="lg"
              className="h-13 bg-cream px-7 font-heading text-base uppercase tracking-wide text-primary shadow-[0_14px_30px_-12px_rgba(20,12,8,0.7)] transition-transform hover:-translate-y-0.5 hover:bg-cream/90"
            >
              <Phone className="size-4.5" />
              Call {SITE.phoneDisplay}
            </LinkButton>
            <LinkButton
              href={SITE.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              className="h-13 border-[1.5px] border-cream/40 bg-transparent px-7 font-heading text-base uppercase tracking-wide text-cream backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-cream/10 hover:text-cream"
            >
              <MapPin className="size-4.5" />
              Get Directions
            </LinkButton>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-cream/80"
          >
            <OpenBadge />
            <OpenStatusDetail className="font-medium text-cream/85" />
            <span className="text-cream/40">·</span>
            <span>{SITE.address.street}, {SITE.address.city}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
