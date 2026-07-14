"use client";

import { useEffect, useState } from "react";
import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "./logo";
import { LinkButton } from "./link-button";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // At the very top the header floats over the dark hero image → light treatment.
  const overHero = !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-cream/85 backdrop-blur-md shadow-[0_4px_24px_-16px_rgba(44,26,18,0.5)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Logo onDark={overHero} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "link-underline text-sm font-medium transition-colors",
                overHero
                  ? "text-cream/90 hover:text-white"
                  : "text-foreground/80 hover:text-primary",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton
            href={SITE.phoneHref}
            size="lg"
            className={cn(
              "hidden h-11 px-5 font-heading text-sm uppercase tracking-wide sm:inline-flex",
              overHero &&
                "border-cream/35 bg-cream/15 text-cream backdrop-blur-sm hover:bg-cream/25",
            )}
          >
            <Phone className="size-4" />
            {SITE.phoneDisplay}
          </LinkButton>

          {/* Mobile menu */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  className={cn(
                    "lg:hidden",
                    overHero &&
                      "border-cream/40 bg-cream/10 text-cream backdrop-blur-sm hover:bg-cream/20 hover:text-cream",
                  )}
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[86%] max-w-sm bg-cream px-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="border-b border-border px-6 pb-5 pt-6">
                  <Logo />
                </div>
                <nav className="flex flex-col px-3 py-4" aria-label="Mobile">
                  {NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg px-4 py-3.5 font-heading text-lg uppercase tracking-wide text-foreground/90 transition-colors hover:bg-secondary hover:text-primary"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-auto space-y-3 border-t border-border px-6 py-6">
                  <LinkButton
                    href={SITE.phoneHref}
                    onClick={() => setMenuOpen(false)}
                    size="lg"
                    className="h-12 w-full font-heading uppercase tracking-wide"
                  >
                    <Phone className="size-4" />
                    Call {SITE.phoneDisplay}
                  </LinkButton>
                  <LinkButton
                    href={SITE.mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    variant="outline"
                    size="lg"
                    className="h-12 w-full font-heading uppercase tracking-wide"
                  >
                    Get Directions
                  </LinkButton>
                  <p className="pt-1 text-center text-sm text-muted-foreground">
                    {SITE.address.street}, {SITE.address.city}
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
