import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { TrustBar } from "@/components/site/trust-bar";
import { Services } from "@/components/site/services";
import { Process } from "@/components/site/process";
import { CraftBanner } from "@/components/site/craft-banner";
import { Gallery } from "@/components/site/gallery";
import { Reviews } from "@/components/site/reviews";
import { Faq } from "@/components/site/faq";
import { Visit } from "@/components/site/visit";
import { CTA } from "@/components/site/cta";
import { Footer } from "@/components/site/footer";
import { MobileCallBar } from "@/components/site/mobile-call-bar";
import { StructuredData } from "@/components/site/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <CraftBanner />
        <Gallery />
        <Reviews />
        <Faq />
        <Visit />
        <CTA />
      </main>
      <Footer />
      <MobileCallBar />
      {/* spacer so the mobile call bar never covers footer content */}
      <div aria-hidden className="h-20 lg:hidden" />
    </>
  );
}
