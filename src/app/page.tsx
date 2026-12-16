import { Header, MobileCtaBar, RevealObserver } from "@/components/client";
import {
  UtilityBar,
  Hero,
  TrustStrip,
  WhenToConsult,
  Expertise,
  About,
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
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <UtilityBar />
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <WhenToConsult />
        <Expertise />
        <About />
        <Process />
        <Refer />
        <Academics />
        <Reviews />
        <Faq />
        <Tips />
        <Book />
      </main>
      <Footer />
      <MobileCtaBar />
      <RevealObserver />
    </>
  );
}
