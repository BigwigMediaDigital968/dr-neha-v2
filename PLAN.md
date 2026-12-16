# Dr. Neha Rastogi Panda: Personal Website Plan

This plan is based on the discovery-call MOM (11 Dec 2026) and four design references. Two planning agents contributed: one on brand, content and SEO, and one on design and engineering.

## 1. What the MOM tells us the site must do

| MOM point | What the website does about it |
|---|---|
| Personal brand, ahead of Fortis (Q7) | Her name and specialty lead the page. Fortis appears only as text ("consults at"), with no logo until Fortis marketing approves (Q26 is still open). The convener / stewardship role is not shown in the hero. |
| More OPD + IPD patients (Q1) | A booking CTA in the hero, after expertise, after the process steps and in contact. A sticky Call / WhatsApp / Book bar on mobile. An FAQ answers questions about ICU / in-patient consults. |
| More doctor referrals (Q1, Q6) | A dedicated "For colleagues: refer a patient" band with a WhatsApp referral pathway. |
| Academic visibility (Q21) | A "Teaching, research & talks" section linking to LinkedIn, ready for the publications and talks list. |
| "Delayed belief": people don't know what an ID specialist is (Q8) | A symptom-led "When should you see an ID specialist?" section placed straight after the hero. |
| Core focus: PUO, sepsis / critical care, low immunity, TB, HIV (Q5) | Six expertise cards: those five, plus antibiotic-resistant infections (from her keywords in Q19). |
| Her one-liner: "anticipates, apprehends and treats" (Q4) | Used as the brand line: **Anticipate · Apprehend · Treat**. |
| Story: her mother, AIIMS MD → DM ID (Q10) | An "About" section with her story and an education timeline. |
| ~50% of patients come from Google / Instagram (Q6); keywords (Q19); Google Ads (Q22) | Next.js static HTML, a keyword-led title / H1, Physician + FAQPage JSON-LD, sitemap and robots files, and fast mobile pages for Ads Quality Score. |
| Seasonal, outbreak-led content in English and Hindi (Q13, Q15) | A "Health tips this season" teaser. The fonts and content file are ready for a Hindi version. |

## 2. Framework: **Next.js 16 (App Router), static export**

A React (Vite) single-page app sends an empty HTML shell, which is weak for local SEO and Google Ads landing pages. Next.js gives us:
- fully rendered HTML
- the Metadata API
- `sitemap.ts` and `robots.ts`
- `next/font`

It is still hostable anywhere as static files (`out/`).
Stack: Next 16, React 19, Tailwind v4, lucide-react, with no animation or UI libraries.

## 3. Design direction: "clinical calm, editorial confidence"

From the references:
- **Refs 1 and 2:** clinical trust, a top utility bar, icon-tile service cards, and a teal / navy palette.
- **Ref 3:** a large portrait "Welcome" section with a credential box.
- **Ref 4 (GENEX):** a pale blue-grey canvas, large rounded containers, thin oversized headlines, navy pill buttons with an arrow circle, and big-number stat cards.

The result should read as a *senior specialist*, not a hospital template.

**Colours**

| Name | Hex | Use |
|---|---|---|
| Navy 900 | #0F1E3D | Text and primary buttons |
| Navy 950 | #0B1730 | Footer |
| Teal 700 | #0E7C86 | Accent text (meets AA contrast) |
| Teal 500 | #1A9AA8 | Decoration only |
| Teal 50 | #E3F3F4 | |
| Surface | #E8EDF3 | |
| Soft | #F5F8FB | |
| Muted text | #4A5873 | |
| Border | #D5DEE8 | |

**Type**
- Headings: Manrope (light 300 for display sizes, 600 for small headings)
- Body: Inter
- Hindi later: Noto Sans Devanagari

**Shape:** 32px section containers, 24px cards, pill buttons, and borders in place of heavy shadows.

**Images:** no stock "random doctor" photos. A styled portrait frame (initials on a gradient with a microbe pattern) stands in until her professional photo arrives. To swap it, set `portrait` in `src/data/site.ts`.

## 4. Page structure: a single landing page

**Scope:** one page only (`/`), with no sub-pages, blog or language routes. The navigation is in-page anchor links. Everything below is a section of that one page.

1. Utility bar: Fortis Gurugram, OPD hours, phone
2. Sticky header: name wordmark, anchor nav, "Book Consultation"
3. Hero: H1 "Infectious Diseases Specialist in Gurugram", focus line, CTAs, AIIMS credential chips, portrait and floating "Anticipate · Apprehend · Treat" card
4. Trust strip: AIIMS-trained · Senior Consultant FMRI · OPD + in-patient consults · English & Hindi
5. When to see an ID specialist: eight symptom triggers
6. What I treat: six focus areas, plus a line on general infections
7. About / story with an education timeline
8. First visit: four steps
9. For referring doctors: a navy band with the referral pathway
10. Teaching, research & talks: placeholders for her list, plus LinkedIn
11. Patient reviews: links to her Google reviews, with no curated testimonials (see the NMC rules in section 6)
12. FAQs: eight questions, also used for the FAQPage schema
13. Health tips this season: winter topics
14. Contact: a form that builds a WhatsApp or email message, an address card and a click-to-load map
15. Footer: name, address and phone, links, emergency note and disclaimer
16. Mobile sticky Call / WhatsApp / Book bar

## 5. SEO

- **Title:** "Dr. Neha Rastogi Panda | Infectious Diseases Specialist in Gurugram"
- **Target keywords:**
  - infectious disease specialist Gurugram
  - infectious disease doctor Delhi NCR
  - prolonged fever treatment Gurugram
  - fever for 3 weeks doctor
  - sepsis specialist Gurugram
  - ICU infection specialist
  - antibiotic resistance / MDR infection treatment
  - TB specialist Gurugram
  - HIV specialist Gurugram
  - infection specialist for cancer / transplant patients
- **Schema:** Physician (with alternateName "Dr. Neha Rastogi" and hospitalAffiliation FMRI), FAQPage and WebSite.

## 6. Compliance (NMC / DPDP)

- No "best", "top", "No. 1", cure claims or outcome statistics.
- No curated testimonials. The site links to her Google reviews instead.
- HIV / TB copy is stigma-free. Neither the form nor the WhatsApp pre-fill asks for a diagnosis ("Concern (optional)").
- The form has a consent checkbox. The footer carries a medical disclaimer and an emergency note.

## 7. Placeholders to confirm (all in `src/data/site.ts` / `content.ts`, marked `TODO(CLIENT)`)

- Name format: "Dr. Neha Rastogi Panda" for now
- Phone, WhatsApp, email and OPD timings
- Professional photos
- Fortis name / logo approval
- Publications, talks, awards and society memberships
- Social handles
- Whether teleconsultation is offered
- Referral turnaround time
- Domain (status of the old domain)
- Google Business Profile URL
