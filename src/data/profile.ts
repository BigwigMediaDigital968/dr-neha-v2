// ─────────────────────────────────────────────────────────────────────────────
// "Know your doctor": academics, CV, awards, publications, talks.
// Same file in v1 and v2. Only MD/DM (AIIMS) and the FMRI role are confirmed (MOM).
// Every entry in [brackets] is a PLACEHOLDER: replace from her CV before launch.
// Do not invent awards or papers. If a list is empty, its tab is hidden.
// ─────────────────────────────────────────────────────────────────────────────

export type Entry = { year: string; title: string; meta?: string; href?: string };

export const profile = {
  eyebrow: "Know your doctor",
  title: "Qualifications, experience and academic work",
  intro:
    "Everything you may want to check before you consult: where Dr. Neha trained, where she practises, and her work in teaching, research and public health.",

  // TODO(CLIENT): NMC / State Medical Council registration number.
  registration: "[Reg. no. to be added]",
  languages: "English, हिन्दी",
  // TODO(CLIENT): upload her CV as /public/dr-neha-rastogi-panda-cv.pdf and set this path.
  cvUrl: null as string | null,

  highlights: [
    { value: "MD", label: "Internal Medicine, AIIMS New Delhi" },
    { value: "DM", label: "Infectious Diseases, AIIMS New Delhi" },
    { value: "FMRI", label: "Senior Consultant, Gurugram" },
  ],

  memberships: [
    // TODO(CLIENT): exact society names (MOM: active in national & international ID societies)
    "[Clinical Infectious Diseases Society (CIDS)]",
    "[International society membership]",
  ],

  interests: ["Antimicrobial resistance", "Sepsis", "Prolonged fever (PUO)", "TB & HIV", "Infections in low immunity", "Adult vaccination", "Infection prevention"],

  tabs: [
    {
      id: "education",
      label: "Education",
      entries: [
        { year: "[Year]", title: "DM, Infectious Diseases", meta: "All India Institute of Medical Sciences, New Delhi" },
        { year: "[Year]", title: "MD, Internal Medicine", meta: "All India Institute of Medical Sciences, New Delhi" },
        { year: "[Year]", title: "[MBBS]", meta: "[College, University]" },
      ] as Entry[],
    },
    {
      id: "experience",
      label: "Experience",
      entries: [
        { year: "[Year] – now", title: "Senior Consultant, Infectious Diseases", meta: "Fortis Memorial Research Institute, Gurugram" },
        { year: "[Year]", title: "[Previous role]", meta: "[Hospital, City]" },
        { year: "[Year]", title: "[Senior Residency, Infectious Diseases]", meta: "AIIMS, New Delhi" },
      ] as Entry[],
    },
    {
      id: "awards",
      label: "Awards",
      entries: [
        { year: "[Year]", title: "[Award or honour]", meta: "[Awarding body]" },
        { year: "[Year]", title: "[Best paper / poster award]", meta: "[Conference]" },
        { year: "[Year]", title: "[Fellowship or scholarship]", meta: "[Institution]" },
      ] as Entry[],
    },
    {
      id: "publications",
      label: "Publications",
      entries: [
        { year: "[Year]", title: "[Article title]", meta: "[Authors] · [Journal]", href: undefined },
        { year: "[Year]", title: "[Article title]", meta: "[Authors] · [Journal]" },
        { year: "[Year]", title: "[Book chapter or guideline contribution]", meta: "[Publisher]" },
      ] as Entry[],
    },
    {
      id: "talks",
      label: "Talks & media",
      entries: [
        { year: "[Year]", title: "[Conference talk title]", meta: "[Conference, City]" },
        { year: "[Year]", title: "Public updates on outbreaks such as Nipah", meta: "[Media outlet / podcast]" },
        { year: "[Year]", title: "[Podcast or panel]", meta: "[Channel]" },
      ] as Entry[],
    },
  ],
};
