import type { ReactNode } from "react";
import { Check, Plus, Syringe, CalendarClock, ClipboardList, BellRing, AlertCircle } from "lucide-react";
import { Button, Container, Eyebrow, SectionTitle, MicrobePattern, WhatsAppIcon } from "@/components/ui";
import { AppointmentForm } from "@/components/client";
import { site, links } from "@/data/site";
import { vax } from "@/data/vaccination";

/* Eyebrow in the site's "small line after" style (no icon tile). */
function VaxEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-teal-100">
      {children}
      <span className="h-px w-12 bg-teal-100/60" aria-hidden />
    </p>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
export function VaxHero() {
  const plan = [
    { v: "Influenza", d: "Every year, before winter", done: true },
    { v: "Pneumococcal", d: "One dose today", done: true },
    { v: "Shingles", d: "Dose 2 due in 2 months", done: false },
    { v: "Td booster", d: "Due in 2031", done: false },
  ];
  return (
    <section id="top" aria-labelledby="vax-title" className="pt-3 md:pt-5">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-navy-900 text-white">
          <MicrobePattern className="pointer-events-none absolute -right-24 -top-16 w-[560px] text-white/[0.06]" />
          <div className="relative grid gap-12 px-6 py-12 md:px-12 md:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="lg:col-span-7">
              <VaxEyebrow>{vax.hero.eyebrow}</VaxEyebrow>
              <h1 id="vax-title" className="mt-10">
                <span className="sr-only">Adult vaccination in {site.city} with {site.name}. </span>
                <span className="display block text-[clamp(2.5rem,5.6vw,4.6rem)] font-light">{vax.hero.title}</span>
                <span className="display mt-2 block text-[clamp(1.5rem,3vw,2.4rem)] font-light text-teal-100">{vax.tagline}.</span>
              </h1>
              <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-white/75 md:text-lg">{vax.hero.sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="#book" variant="light" arrow>
                  Book vaccination consult
                </Button>
                <Button href={links.vaccination} variant="ghost" external>
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </Button>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-white/85">
                {vax.hero.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className="size-4 text-teal-500" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Example plan card over a photo: shows what the patient walks away with */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[28px] bg-linear-to-b from-teal-500/30 to-navy-800 lg:mr-0">
                <div className="absolute inset-x-[10%] bottom-0 h-[74%] rounded-t-full bg-white/10" aria-hidden />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-doctor.webp"
                  alt={`${site.name}, infectious diseases specialist`}
                  width={697}
                  height={1040}
                  fetchPriority="high"
                  className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain object-bottom drop-shadow-[0_20px_30px_rgb(11_23_48/0.45)]"
                />
              </div>
              <figure className="relative mx-auto -mt-24 w-[90%] max-w-[340px] rounded-3xl bg-white p-5 text-navy-900 shadow-soft lg:absolute lg:-left-4 lg:bottom-8 lg:mt-0">
                <figcaption className="flex items-center justify-between">
                  <span className="eyebrow text-[11px] text-teal-700">Example plan</span>
                  <CalendarClock className="size-4 text-teal-700" aria-hidden />
                </figcaption>
                <ol className="mt-4 space-y-3">
                  {plan.map((p) => (
                    <li key={p.v} className="flex items-center gap-3">
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full ${p.done ? "bg-teal-700 text-white" : "border border-dashed border-navy-900/30 text-transparent"}`}
                        aria-label={p.done ? "Given" : "Upcoming"}
                      >
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      <span className="leading-tight">
                        <span className="block text-[15px] font-semibold">{p.v}</span>
                        <span className="block text-[13px] text-muted">{p.d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </figure>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Why adults ───────────────────────── */
export function VaxWhy() {
  return (
    <section aria-labelledby="why-title" className="py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-6">
          <Eyebrow>Why it matters</Eyebrow>
          <SectionTitle id="why-title" className="mt-4">
            {vax.why.title}
          </SectionTitle>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">{vax.why.text}</p>
        </div>
        <ul className="lg:col-span-6 lg:pt-12">
          {vax.why.stats.map((s) => (
            <li key={s.value} className="reveal flex items-center gap-6 border-t border-line py-6 last:border-b">
              <span className="display w-32 shrink-0 text-[clamp(2.5rem,4.5vw,3.5rem)] font-light leading-none text-teal-700">{s.value}</span>
              <span className="text-[17px] leading-snug text-navy-900">{s.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Who should come ───────────────────────── */
export function VaxWho() {
  return (
    <section aria-labelledby="who-title" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="reveal max-w-2xl">
          <Eyebrow>Is this for me?</Eyebrow>
          <SectionTitle id="who-title" className="mt-4">
            {vax.who.title}
          </SectionTitle>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {vax.who.items.map((w, i) => (
            <li key={w.t} className="reveal flex flex-col rounded-3xl bg-white p-6 transition-shadow duration-300 hover:shadow-soft">
              <span className="display text-sm font-semibold tabular-nums text-teal-700">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-4 text-[19px] font-semibold leading-snug tracking-[-0.01em]">{w.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.d}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Vaccines (table on desktop, cards on mobile) ───────────────────────── */
export function VaxList() {
  const cols = "md:grid md:grid-cols-[1.1fr_1.3fr_1.6fr_1fr] md:gap-6";
  return (
    <section id="vaccines" aria-labelledby="list-title" className="py-16 md:py-24">
      <Container>
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Vaccines</Eyebrow>
            <SectionTitle id="list-title" className="mt-4">
              {vax.vaccines.title}
            </SectionTitle>
          </div>
          <p className="max-w-sm text-muted">{vax.vaccines.text}</p>
        </div>
        <div className="reveal mt-12 overflow-hidden rounded-[28px] border border-line">
          <div className={`hidden bg-navy-900 px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-white/70 ${cols}`} aria-hidden>
            <span>Vaccine</span>
            <span>Protects against</span>
            <span>Usually advised for</span>
            <span>Doses</span>
          </div>
          <ul>
            {vax.vaccines.items.map((v) => (
              <li key={v.name} className={`border-t border-line px-6 py-5 first:border-t-0 md:first:border-t-0 ${cols}`}>
                <span className="flex items-center gap-3">
                  <Syringe className="size-4 shrink-0 text-teal-700" aria-hidden />
                  <span className="display text-[17px] font-semibold">{v.name}</span>
                </span>
                <span className="mt-2 block text-[15px] text-navy-900 md:mt-0">
                  <span className="sr-only">Protects against: </span>
                  {v.protects}
                </span>
                <span className="mt-1 block text-[15px] text-muted md:mt-0">
                  <span className="font-semibold md:hidden">For: </span>
                  {v.for}
                </span>
                <span className="mt-1 block text-[15px] font-medium text-teal-700 md:mt-0">
                  <span className="sr-only">Doses: </span>
                  {v.doses}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── How it works ───────────────────────── */
export function VaxSteps() {
  const icons = [ClipboardList, CalendarClock, Syringe, BellRing];
  return (
    <section aria-labelledby="steps-title" className="pb-16 md:pb-24">
      <Container>
        <div className="rounded-[32px] bg-soft px-6 py-12 md:px-12 md:py-16">
          <div className="reveal">
            <Eyebrow>How it works</Eyebrow>
            <SectionTitle id="steps-title" className="mt-4">
              One visit, a plan for years
            </SectionTitle>
          </div>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {vax.steps.map((s, i) => {
              const Icon = icons[i];
              return (
                <li key={s.t} className="reveal border-t border-navy-900/15 pt-6">
                  <span className="flex items-center justify-between">
                    <span className="display text-[48px] font-extralight leading-none text-teal-700">{String(i + 1).padStart(2, "0")}</span>
                    <Icon className="size-6 text-navy-900/40" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
export function VaxFaq() {
  return (
    <section id="faq" aria-labelledby="vfaq-title" className="pb-16 md:pb-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-4">
          <Eyebrow>Common doubts</Eyebrow>
          <SectionTitle id="vfaq-title" className="mt-4">
            Questions about adult vaccines
          </SectionTitle>
        </div>
        <div className="lg:col-span-8">
          {vax.faqs.map((f) => (
            <details key={f.q} className="reveal group border-b border-line">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-[17px] font-semibold">
                {f.q}
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 group-open:border-navy-900 group-open:bg-navy-900 group-open:text-white">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="max-w-[64ch] pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Book ───────────────────────── */
export function VaxBook() {
  return (
    <section id="book" aria-labelledby="vbook-title" className="pb-16 md:pb-24">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="reveal rounded-[32px] border border-line p-6 md:p-10 lg:col-span-7">
          <Eyebrow>Book</Eyebrow>
          <SectionTitle id="vbook-title" className="mt-4">
            Book a vaccination consultation
          </SectionTitle>
          <p className="mb-8 mt-4 text-muted">
            Bring any earlier vaccination records you have. If you don&apos;t have them, that&apos;s fine: we&apos;ll plan from what you remember.
          </p>
          <AppointmentForm kind="vaccination" />
        </div>
        <div className="reveal flex flex-col gap-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[32px] bg-navy-900 p-7 text-white md:p-9">
            <MicrobePattern className="pointer-events-none absolute -bottom-20 -right-16 w-[340px] text-white/[0.06]" />
            <VaxEyebrow>{vax.brand}</VaxEyebrow>
            <p className="display mt-8 text-2xl font-light leading-snug">{site.hospital}</p>
            <address className="mt-2 not-italic text-white/70">
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </address>
            <p className="mt-4 text-white/70">OPD: {site.opd}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={links.vaccination} variant="light" external>
                <WhatsAppIcon className="size-5 text-[#1da851]" /> WhatsApp
              </Button>
              <Button href={links.tel} variant="ghost">
                Call {site.phoneDisplay}
              </Button>
            </div>
          </div>
          <p className="flex gap-3 rounded-2xl bg-surface p-4 text-sm leading-relaxed text-muted">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden />
            {vax.disclaimer}
          </p>
        </div>
      </Container>
    </section>
  );
}
