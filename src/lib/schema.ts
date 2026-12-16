import { site } from "@/data/site";
import { expertise } from "@/data/content";

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": `${site.url}/#physician`,
        name: site.name,
        alternateName: site.shortName,
        url: site.url,
        description:
          "AIIMS-trained infectious diseases specialist in Gurugram for prolonged fever, sepsis, TB, HIV and infections in people with low immunity.",
        medicalSpecialty: "InfectiousDisease",
        jobTitle: site.role,
        telephone: site.phoneE164,
        email: site.email,
        address,
        areaServed: ["Gurugram", "Delhi NCR"],
        knowsLanguage: ["en", "hi"],
        knowsAbout: expertise.map((e) => e.title),
        alumniOf: { "@type": "CollegeOrUniversity", name: "All India Institute of Medical Sciences, New Delhi" },
        hospitalAffiliation: { "@type": "Hospital", name: site.hospital, address },
        sameAs: Object.values(site.social),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
      },
    ],
  };
}

/** FAQPage markup for one page's own questions (kept per page, never site-wide). */
export function faqJsonLd(list: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export const ldScript = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
