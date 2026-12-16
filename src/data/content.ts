import {
  Thermometer,
  Activity,
  ShieldPlus,
  Wind,
  HeartHandshake,
  Pill,
  GraduationCap,
  Building2,
  BedDouble,
  Languages,
  type LucideIcon,
} from "lucide-react";

// All page copy lives here so it can be reviewed by Dr. Neha in one place
// (and translated to Hindi later). NMC-safe wording: no "best", no cure claims.

// Root-relative so the same nav works on /adult-vaccination/ and /privacy/.
export const nav = [
  { label: "Expertise", href: "/#expertise" },
  { label: "Know your doctor", href: "/#know" },
  { label: "Adult vaccination", href: "/adult-vaccination/" },
  { label: "For doctors", href: "/#refer" },
  { label: "FAQs", href: "/#faq" },
];

export const hero = {
  eyebrow: "Infectious Diseases Specialist · Gurugram",
  titleA: "Infections, understood.",
  titleB: "From first fever to full recovery.",
  sub: "Expert care for fevers that won't go away, sepsis, TB, HIV and infections in people with weak immunity. I find the cause, choose the right treatment and stay with you until the infection has gone.",
  chips: ["MD, AIIMS New Delhi", "DM Infectious Diseases, AIIMS", "Senior Consultant, FMRI"],
};

export const trust: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: GraduationCap, title: "AIIMS-trained", text: "MD & DM (Infectious Diseases)" },
  { icon: Building2, title: "Fortis Memorial Research Institute", text: "Senior Consultant, Gurugram" },
  { icon: BedDouble, title: "OPD & in-patient care", text: "Including ICU consultations" },
  { icon: Languages, title: "English & हिन्दी", text: "Consultations in both languages" },
];

export const when = {
  title: "When should you see an infectious diseases specialist?",
  intro:
    "An ID specialist is a doctor trained specifically to find the cause of an infection and treat it correctly. That includes choosing the right antibiotic, and knowing when not to use one. Consider a consultation if:",
  items: [
    "Fever for more than 2–3 weeks with no clear cause",
    "Fever that keeps returning despite several antibiotic courses",
    "An infection during chemotherapy, after a transplant, or with diabetes or steroids",
    "A family member in the ICU with sepsis or a hospital-acquired infection",
    "A lab report that says “resistant”, “MDR” or “superbug”",
    "Suspected or confirmed TB, or a positive HIV test",
    "Infection after surgery, or in a bone, joint or implant",
    "Unexplained weight loss, night sweats or swollen glands",
  ],
  note: "You don't need a referral. Many patients book directly.",
};

export const expertise: { icon: LucideIcon; title: string; text: string; id: string }[] = [
  {
    id: "fever",
    icon: Thermometer,
    title: "Prolonged & unexplained fever",
    text: "A systematic work-up to find the cause of fevers that have lasted weeks (PUO), without unnecessary tests.",
  },
  {
    id: "sepsis",
    icon: Activity,
    title: "Sepsis & critical-care infections",
    text: "Bedside consultation for ICU and admitted patients, working alongside the treating team.",
  },
  {
    id: "immunity",
    icon: ShieldPlus,
    title: "Infections in low immunity",
    text: "Cancer, transplant, diabetes, kidney disease and patients on steroids or biologics.",
  },
  {
    id: "tb",
    icon: Wind,
    title: "Tuberculosis",
    text: "Including drug-resistant TB and TB outside the lungs, with complete, supervised treatment.",
  },
  {
    id: "hiv",
    icon: HeartHandshake,
    title: "HIV care",
    text: "Confidential, respectful, long-term care, along with prevention advice.",
  },
  {
    id: "amr",
    icon: Pill,
    title: "Antibiotic-resistant infections",
    text: "Careful treatment of MDR and other ‘superbug’ infections, using antibiotics wisely.",
  },
];

export const alsoTreat =
  "Also: pneumonia, urinary, skin, bone & joint and post-surgical infections, travel and tropical fevers (dengue, typhoid, malaria, scrub typhus) and adult vaccination.";

export const about = {
  eyebrow: "About Dr. Neha",
  title: "Why infections became my life's work",
  paras: [
    "Losing my mother taught me how serious an infection can become, and how often it is underestimated. In India, fever and infection are the most common reasons people fall ill. Yet care is often split across specialities, and antibiotics are started before the cause is known.",
    "I trained in Internal Medicine at AIIMS, New Delhi, and then in Infectious Diseases at AIIMS, in one of the country's first DM programmes in the speciality.",
    "Today I take each patient's infection from start to finish. I find the cause, treat it precisely and try to stay one step ahead of it.",
  ],
  quote: "Not only treating infections, but anticipating and apprehending them.",
  timeline: [
    { k: "MD", v: "Internal Medicine · AIIMS, New Delhi" },
    { k: "DM", v: "Infectious Diseases · AIIMS, New Delhi" },
    { k: "Now", v: "Senior Consultant, Infectious Diseases · Fortis Memorial Research Institute, Gurugram" },
    // TODO(CLIENT): society memberships, awards
  ],
};

export const process = [
  { t: "Book", d: "Online, by phone or on WhatsApp. No referral needed." },
  { t: "Bring your reports", d: "Earlier reports, scans, discharge summaries and every medicine taken, especially antibiotics." },
  { t: "Understand", d: "A detailed history and examination, with a clear explanation of the likely cause and only the tests that are needed." },
  { t: "Follow through", d: "A written plan and follow-up until you recover, coordinated with your treating team if you are admitted." },
];

export const refer = {
  eyebrow: "For colleagues",
  title: "Refer a patient",
  text: "I'm glad to share care on PUO, sepsis, infections in immunocompromised patients, MDR organisms, TB, HIV and antibiotic optimisation. Your patient returns to you with a clear written plan, and I keep you updated.",
  steps: ["Send a short summary and reports on WhatsApp or email", "OPD appointment or in-patient consult is arranged", "A written opinion goes back to you"],
  // TODO(CLIENT): referral turnaround time
};

export const academics = {
  title: "Teaching, research & talks",
  text: "I am active in national and international ID societies and want Indian clinical experience to be better represented in global forums. I share talks, papers and updates regularly on LinkedIn.",
  stats: [
    { tag: "Training", value: "AIIMS", label: "MD and DM, both at AIIMS New Delhi" },
    { tag: "Hospital role", value: "IC & AMS", label: "Infection control and antibiotic stewardship at FMRI" },
    { tag: "Community", value: "5,000+", label: "Doctors and followers on LinkedIn" },
  ],
  // TODO(CLIENT): publications, conference talks, awards
  items: [
    "Publications, awards and conference talks: see Know your doctor",
    "Media and podcast appearances, including public updates on outbreaks such as Nipah",
  ],
};

export const faqs = [
  {
    q: "What does an infectious diseases specialist do?",
    a: "An ID specialist diagnoses and treats infections of every kind, especially complicated, prolonged or resistant ones, and guides the right use of antibiotics.",
  },
  {
    q: "My fever has lasted three weeks. Should I see an ID specialist?",
    a: "Yes. A fever lasting more than 2–3 weeks without a clear cause needs a structured evaluation rather than repeated courses of antibiotics.",
  },
  { q: "Do I need a referral from another doctor?", a: "No. You can book a consultation directly." },
  {
    q: "Will I be given strong antibiotics?",
    a: "Only if they are needed. The aim is the right antibiotic, at the right dose, for the right duration, and sometimes that means no antibiotic at all.",
  },
  {
    q: "Can you see my family member who is admitted in the ICU?",
    a: "Yes. For patients admitted at Fortis Memorial Research Institute, an ID consultation can be requested through the treating team. For patients in other hospitals, please call to discuss.",
  },
  {
    q: "Is consultation for HIV or TB confidential?",
    a: "Completely. Your information is not shared with anyone without your consent.",
  },
  {
    q: "What should I bring to my first appointment?",
    a: "All earlier reports, prescriptions and discharge summaries, plus the names and dates of medicines taken, especially antibiotics.",
  },
  {
    q: "Do you offer online consultations?",
    a: "Please call or WhatsApp to check whether a video consultation suits your situation. Follow-ups can often be done online.", // TODO(CLIENT): confirm teleconsult
  },
];

export const tips = {
  title: "Health tips for this season",
  text: "Short, practical advice in English and Hindi. Topics follow the season and current outbreaks.",
  items: [
    { tag: "Winter", title: "Pneumonia: when a cough needs a doctor", lang: "EN · हिं", img: "/images/tip-pneumonia.jpg" },
    { tag: "Elderly care", title: "Winter fevers in older adults: warning signs", lang: "EN · हिं", img: "/images/tip-elderly.jpg" },
    { tag: "Antibiotics", title: "Why you shouldn't start antibiotics on your own", lang: "EN · हिं", img: "/images/tip-antibiotics.jpg" },
  ],
};

export const disclaimer =
  "Information on this website is for general awareness only and is not a substitute for a medical consultation. In an emergency, go to the nearest hospital emergency department.";

// TODO(CLIENT): replace with real quotes collected with the patient's written consent.
// The quotes, rating and count below are PLACEHOLDERS written for the design. Do not launch
// with them. Experience only, no outcome claims (NMC).
export const testimonials = {
  placeholder: true,
  // TODO(CLIENT): real figures from her Google Business Profile.
  rating: "4.9",
  reviewCount: "120+",
  items: [
    {
      quote:
        "She went through every old report before saying anything, then explained what was causing the fever and why. For the first time we understood the plan.",
      name: "R. S.",
      role: "Family member · Gurugram",
    },
    {
      quote:
        "During my father's ICU stay she was calm and clear with us every day: which antibiotic, why, and for how long. That made a very hard week easier.",
      name: "A. K.",
      role: "Daughter of a patient",
    },
    {
      quote: "Respectful, unhurried and completely confidential. I never once felt judged.",
      name: "Patient",
      role: "Delhi NCR",
    },
    {
      quote:
        "Our physician referred us after weeks of fever. She coordinated the tests and kept our doctor updated, so nothing fell through the gaps.",
      name: "M. G.",
      role: "Patient · Faridabad",
    },
    {
      quote:
        "She explained in Hindi for my mother and in detail for me. We always knew what was happening and what to watch for at home.",
      name: "S. P.",
      role: "Son of a patient",
    },
    {
      quote: "Clear written plan, quick replies to our questions, and follow-up until the very end. We felt looked after.",
      name: "N. R.",
      role: "Patient · Gurugram",
    },
  ],
};