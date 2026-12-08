import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { SiteHeader } from "@/components/site-header";
import { FloatingBookButton } from "@/components/FloatingBookButton";
import { Hero, ServiceMarquee, TopBar, TrustStrip } from "@/components/sections/top-and-hero";
import { CtaBanner, DpfSpotlight, Intro, Services } from "@/components/sections/services";
import { HowItWorks, Reviews, StatsBar, WhoWeHelp, WhyUs } from "@/components/sections/trust";
import { Faq, FinalCta, MobileCtaBar, ServiceArea, SiteFooter } from "@/components/sections/closing";

export default function Page() {
  return (
    <div id="top" className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-3 font-semibold text-brand shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <TopBar />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TrustStrip />
        <Intro />
        <Services />
        <CtaBanner />
        <WhyUs />
        <HowItWorks />
        <StatsBar />
        <DpfSpotlight />
        <ServiceMarquee />
        <Reviews />
        <WhoWeHelp />
        <ServiceArea />
        <Faq />
        <FinalCta />
      </main>

      <SiteFooter />
      <MobileCtaBar />
      <FloatingBookButton />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd()) }}
      />
    </div>
  );
}
