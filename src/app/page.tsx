import { Header, MobileCtaBar, RevealObserver } from "@/components/client";
import { faqJsonLd, ldScript } from "@/lib/schema";
import { faqs } from "@/data/content";
import {
  UtilityBar,
  Hero,
  TrustStrip,
  WhenToConsult,
  Expertise,
  VaxPromo,
  About,
  KnowDoctor,
  Process,
  Refer,
  Academics,
  Reviews,
  Faq,
  Tips,
  Book,
  Footer,
} from "@/components/sections";

// Single landing page: every section lives here, navigated by in-page anchors.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(faqJsonLd(faqs))} />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <UtilityBar />
      <Header bookHref="#book" />
      <main id="main">
        <Hero />
        <TrustStrip />
        <WhenToConsult />
        <Expertise />
        <VaxPromo />
        <About />
        <KnowDoctor />
        <Process />
        <Refer />
        <Academics />
        <Reviews />
        <Faq />
        <Tips />
        <Book />
      </main>
      <Footer />
      <MobileCtaBar bookHref="#book" />
      <RevealObserver />
    </>
  );
}
