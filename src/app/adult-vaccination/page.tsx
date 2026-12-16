import type { Metadata } from "next";
import { Header, MobileCtaBar, RevealObserver } from "@/components/client";
import { UtilityBar, Footer } from "@/components/sections";
import { VaxHero, VaxWhy, VaxWho, VaxList, VaxSteps, VaxFaq, VaxBook } from "@/components/vaccination";
import { faqJsonLd, ldScript } from "@/lib/schema";
import { site, links } from "@/data/site";
import { vax } from "@/data/vaccination";

const title = `Adult Vaccination in Gurugram | ${site.name}`;
const description =
  "Personal adult vaccination plans from an AIIMS-trained infectious diseases specialist at FMRI, Gurugram: flu, pneumonia, shingles, hepatitis B, HPV, Tdap and travel vaccines.";

// Dedicated landing page for the adult-vaccination Google Ads campaign.
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "adult vaccination Gurugram",
    "vaccination for adults near me",
    "flu vaccine Gurugram",
    "pneumonia vaccine for elderly",
    "shingles vaccine Gurugram",
    "hepatitis B vaccine adults",
    "HPV vaccine for women Gurugram",
    "travel vaccination Gurugram",
    "vaccines for students going abroad",
  ],
  alternates: { canonical: "/adult-vaccination/" },
  openGraph: { type: "website", locale: "en_IN", url: "/adult-vaccination/", siteName: site.name, title, description },
  twitter: { card: "summary_large_image", title, description },
};

const pageLd = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: title,
  url: `${site.url}/adult-vaccination/`,
  about: { "@type": "MedicalTherapy", name: "Adult immunization" },
  audience: { "@type": "PeopleAudience", suggestedMinAge: 18 },
  reviewedBy: { "@id": `${site.url}/#physician` },
};

export default function AdultVaccination() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(pageLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(faqJsonLd(vax.faqs))} />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <UtilityBar />
      <Header bookHref="#book" />
      <main id="main">
        <VaxHero />
        <VaxWhy />
        <VaxWho />
        <VaxList />
        <VaxSteps />
        <VaxFaq />
        <VaxBook />
      </main>
      <Footer />
      <MobileCtaBar bookHref="#book" whatsappHref={links.vaccination} />
      <RevealObserver />
    </>
  );
}
