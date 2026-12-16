// ─────────────────────────────────────────────────────────────────────────────
// Practice details. Everything marked TODO(CLIENT) is a placeholder that must be
// confirmed with Dr. Neha before launch (see PLAN.md §7).
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  url: "https://www.drneharastogi.com", // TODO(CLIENT): final domain (status of old domain unknown)
  name: "Dr. Neha Rastogi Panda", // TODO(CLIENT): confirm name format (MOM Q18)
  shortName: "Dr. Neha Rastogi",
  title: "Infectious Diseases Specialist",
  role: "Senior Consultant, Infectious Diseases",
  hospital: "Fortis Memorial Research Institute",
  hospitalShort: "FMRI, Gurugram",
  city: "Gurugram",
  address: {
    street: "Sector 44, Opposite HUDA City Centre Metro Station",
    locality: "Gurugram",
    region: "Haryana",
    postalCode: "122002",
    country: "IN",
  },
  opd: "Mon – Sat · By appointment", // TODO(CLIENT): OPD days and timings

  phoneDisplay: "+91 00000 00000", // TODO(CLIENT)
  phoneE164: "+910000000000", // TODO(CLIENT)
  whatsapp: "910000000000", // TODO(CLIENT): digits only, with country code
  email: "appointments@example.com", // TODO(CLIENT)

  mapsQuery: "Fortis Memorial Research Institute, Gurugram",
  googleReviewsUrl: "https://www.google.com/search?q=Dr+Neha+Rastogi+Panda+Infectious+Diseases+Gurugram", // TODO(CLIENT): GBP review link

  social: {
    linkedin: "https://www.linkedin.com/", // TODO(CLIENT): handle
    instagram: "https://www.instagram.com/", // TODO(CLIENT): handle
    youtube: "https://www.youtube.com/", // TODO(CLIENT): handle
    facebook: "https://www.facebook.com/", // TODO(CLIENT): handle
  },

  // TODO(CLIENT): replace with Dr. Neha's professional photos once shot.
  // Current images are faceless Unsplash stock (free licence) so no stranger is
  // presented as her. Set to null to fall back to the "NRP" monogram frame.
  portraitHero: "/images/dr-neha-portrait-steth.webp" as string | null, // real portrait (cut-out kept at /images/hero-doctor.webp)
  portraitAbout: "/images/dr-neha-portrait.webp" as string | null, // real portrait (Dec 2026 shoot)
};

const waText = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const links = {
  tel: `tel:${site.phoneE164}`,
  // Deliberately generic: never names a condition (privacy for HIV/TB patients).
  whatsapp: waText(`Hello, I would like to book a consultation with ${site.name}.`),
  vaccination: waText(`Hello, I would like to book an adult vaccination consultation with ${site.name}.`),
  referral: waText(`Hello ${site.shortName}, I am a doctor and would like to refer a patient. Brief summary: `),
  mail: `mailto:${site.email}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`,
  mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`,
  buildWhatsapp: waText,
};
