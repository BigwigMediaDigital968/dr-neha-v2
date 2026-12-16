// ─────────────────────────────────────────────────────────────────────────────
// Adult Vaccination Programme: copy for /adult-vaccination/ (Google Ads landing page).
// Same file in v1 and v2. NMC-safe: no "best", no "expert" claims, no guarantees.
// Clinical lists follow general adult-immunisation practice; Dr. Neha must review
// every line before launch. TODO(CLIENT): confirm which vaccines are stocked at
// her OPD, and whether travel vaccines are given on site or referred.
// ─────────────────────────────────────────────────────────────────────────────

export const vax = {
  brand: "Adult Vaccination Programme",
  tagline: "Protection at every age",
  hero: {
    eyebrow: "Adult Vaccination · Gurugram",
    title: "Vaccines aren't only for children.",
    sub: "A personal vaccination plan for adults, made by an AIIMS-trained infectious diseases specialist. It's based on your age, health, work and travel, so you get the vaccines you need and skip the ones you don't.",
    points: ["Personal schedule", "Written vaccination record", "Reminders for the next dose"],
  },

  why: {
    title: "Why adults need vaccines too",
    text: "Protection from some childhood vaccines fades over time, and a few vaccines were not available when today's adults were young. Diabetes, heart, lung or kidney disease, cancer treatment and older age all make flu, pneumonia and shingles more serious. Vaccination is one of the simplest ways to lower that risk.",
    stats: [
      { value: "18+", label: "Every adult has at least one vaccine worth reviewing" },
      { value: "50+", label: "The age when shingles and pneumonia vaccines usually start" },
      { value: "Yearly", label: "Flu vaccine, ideally a few weeks before winter" },
    ],
  },

  who: {
    title: "Who should book a vaccination consultation?",
    items: [
      { t: "Adults over 50", d: "Flu, pneumonia and shingles protection becomes more important with age." },
      { t: "Diabetes, heart, lung, kidney or liver disease", d: "Infections hit harder and can upset control of the condition." },
      { t: "Low immunity", d: "During cancer treatment, after a transplant, with HIV, or on steroids or biologics. Timing and vaccine type need care." },
      { t: "Planning a pregnancy", d: "Check immunity to rubella, chickenpox and hepatitis B in advance. Tdap and flu are given during pregnancy." },
      { t: "Travellers & pilgrims", d: "Hajj and Umrah, travel to Africa or South America, or long trips abroad." },
      { t: "Students going abroad", d: "Universities often ask for proof of MMR, hepatitis B, meningococcal and other vaccines." },
      { t: "Healthcare workers & caregivers", d: "Hepatitis B, flu and others protect you and the people you look after." },
      { t: "Before surgery or spleen removal", d: "Some vaccines are best given weeks before a planned procedure." },
    ],
  },

  vaccines: {
    title: "Vaccines we advise on",
    text: "Not every adult needs every vaccine. Your plan is decided after a consultation.",
    items: [
      { name: "Influenza (flu)", protects: "Seasonal flu and its complications", for: "All adults, especially 50+, pregnancy and chronic illness", doses: "Once every year" },
      { name: "Pneumococcal", protects: "Pneumonia, blood and brain infections", for: "Older adults and those with chronic disease or low immunity", doses: "1–2 doses, as advised" },
      { name: "Shingles (herpes zoster)", protects: "Painful shingles rash and nerve pain afterwards", for: "Adults 50+, and 18+ with low immunity", doses: "2 doses, 2–6 months apart" },
      { name: "Hepatitis B", protects: "Long-term liver infection", for: "Unvaccinated adults, healthcare workers, dialysis, diabetes", doses: "Usually 3 doses" },
      { name: "Tdap / Td", protects: "Tetanus, diphtheria, whooping cough", for: "All adults; Tdap in every pregnancy", doses: "Booster every 10 years" },
      { name: "HPV", protects: "Cervical and other HPV-related cancers", for: "Up to age 26 routinely; 27–45 after discussion", doses: "2–3 doses" },
      { name: "Hepatitis A & typhoid", protects: "Liver and gut infections from food and water", for: "Adults who aren't immune, travellers, liver disease", doses: "As advised" },
      { name: "MMR & chickenpox", protects: "Measles, mumps, rubella, chickenpox", for: "Adults who aren't immune; not given in pregnancy", doses: "2 doses" },
      { name: "Rabies (before exposure)", protects: "Rabies", for: "Vets, animal handlers, some travellers", doses: "Short course" },
      { name: "Travel vaccines", protects: "Meningococcal, yellow fever and others", for: "Pilgrims and travellers, depending on destination", doses: "Advice, and referral where needed" },
      { name: "RSV", protects: "Respiratory syncytial virus lung infection", for: "Older adults, where available and suitable", doses: "As advised" },
    ],
  },

  steps: [
    { t: "Review", d: "Your age, health conditions, medicines, earlier vaccines, work and travel plans." },
    { t: "Plan", d: "A written, personal schedule that lists which vaccines, in what order, and why." },
    { t: "Vaccinate", d: "Vaccines given safely with observation afterwards. Several can often be given in one visit." },
    { t: "Record & remind", d: "A vaccination record for your files, and a reminder when the next dose is due (only if you opt in)." },
  ],

  faqs: [
    { q: "I had all my vaccines as a child. Do I still need any?", a: "Often yes. Protection from some vaccines fades, boosters such as Td are due every 10 years, and vaccines like shingles and pneumococcal are meant for adults." },
    { q: "Can I take several vaccines on the same day?", a: "In most cases, yes. Many vaccines can be given together safely. Your plan will say which ones can be combined." },
    { q: "I have diabetes / I'm on cancer treatment. Is vaccination safe?", a: "For most people it is especially important. Some live vaccines are avoided when immunity is low, and timing around treatment matters. This is planned with you individually." },
    { q: "Are there side effects?", a: "Usually mild: a sore arm, tiredness or low fever for a day or two. Serious reactions are rare. You're observed after the vaccine is given." },
    { q: "When should I get the flu vaccine?", a: "Once a year, ideally a few weeks before the flu season. In North India that's usually before winter." },
    { q: "Can my whole family book together?", a: "Yes. Choose 'Family / group' in the form and list who needs a review." },
  ],

  disclaimer:
    "Vaccine recommendations depend on your health and history, and are decided after a consultation. Vaccine availability varies. This page is for general awareness and is not medical advice.",
};
