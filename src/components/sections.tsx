import { Check, Clock, MapPin, Phone, Mail, Plus, ArrowRight, AlertCircle, FileText, BadgeCheck, Languages, ShieldCheck } from "lucide-react";
import {
  Button,
  Container,
  Eyebrow,
  SectionTitle,
  MicrobePattern,
  Portrait,
  Photo,
  WhatsAppIcon,
  LinkedInIcon,
  InstagramIcon,
  YouTubeIcon,
  FacebookIcon,
} from "@/components/ui";
import { AppointmentForm, KnowTabs, MapEmbed, TestimonialCarousel } from "@/components/client";
import { profile } from "@/data/profile";
import { site, links } from "@/data/site";
import * as c from "@/data/content";

/* ───────────────────────── Utility bar ───────────────────────── */
export function UtilityBar() {
  return (
    <div className="hidden bg-navy-900 text-[13px] text-white/80 md:block">
      <Container className="flex h-9 items-center justify-between">
        <p className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden /> {site.hospital}, {site.city}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden /> OPD: {site.opd}
          </span>
        </p>
        <p className="flex items-center gap-5">
          <a href={links.tel} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5" aria-hidden /> {site.phoneDisplay}
          </a>
          <a href={links.mail} className="flex items-center gap-1.5 hover:text-white">
            <Mail className="size-3.5" aria-hidden /> {site.email}
          </a>
        </p>
      </Container>
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-3 md:pt-5">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-surface">
          <MicrobePattern className="pointer-events-none absolute -left-24 -top-24 w-[520px] text-navy-900/[0.05]" />
          <div className="relative grid gap-10 px-6 py-12 md:px-12 md:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="lg:col-span-7 lg:pr-4">
              <p className="flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-teal-700">
                Infectious Diseases Specialist · {site.city}
                <span className="h-px w-12 bg-teal-700/60" aria-hidden />
              </p>

              <h1 id="hero-title" className="mt-6">
                <span className="sr-only">
                  {site.name}, Infectious Diseases Specialist in {site.city}.{" "}
                </span>
                <span className="display block text-[clamp(2.6rem,6vw,4.9rem)] font-light text-navy-900">
                  {c.hero.titleA}
                </span>
                <span className="display mt-1 block text-[clamp(1.6rem,3.4vw,2.75rem)] font-light text-teal-700">
                  {c.hero.titleB}
                </span>
              </h1>

              <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-muted md:text-lg">{c.hero.sub}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="#book" arrow>
                  Book appointment
                </Button>
                <Button href={links.whatsapp} variant="outline" external>
                  <WhatsAppIcon className="size-5 text-[#1da851]" /> WhatsApp
                </Button>
                <a href={links.tel} className="inline-flex min-h-12 items-center gap-2 px-3 text-[15px] font-semibold underline-offset-4 hover:underline">
                  <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
                </a>
              </div>

              <ul className="mt-10 flex flex-wrap gap-2" aria-label="Qualifications">
                {c.hero.chips.map((chip) => (
                  <li key={chip} className="rounded-full border border-navy-900/10 bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-navy-900">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:col-span-5">
              <Portrait
                src={site.portraitHero}
                alt={`${site.name}, infectious diseases specialist`}
                priority
                cutout
                className="mx-auto aspect-[4/5] w-full max-w-[420px]"
              />
              <div className="relative mx-auto -mt-10 w-[88%] max-w-[360px] rounded-3xl bg-white p-5 shadow-soft lg:absolute lg:-bottom-6 lg:-left-10 lg:mt-0 lg:w-[300px]">
                <p className="eyebrow text-[11px] text-teal-700">Her approach</p>
                <p className="display mt-2 text-[26px] font-light leading-tight">
                  Anticipate.
                  <br />
                  Apprehend. <span className="text-teal-700">Treat.</span>
                </p>
                <p className="mt-3 text-sm text-muted">{site.role}, {site.hospitalShort}</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Trust strip ───────────────────────── */
export function TrustStrip() {
  return (
    <section aria-label="Highlights" className="py-10 md:py-14">
      <Container>
        <ul className="grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4">
          {c.trust.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                <Icon className="size-[22px]" aria-hidden />
              </span>
              <span>
                <span className="block text-[15px] font-semibold leading-snug">{title}</span>
                <span className="mt-0.5 block text-sm text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── When to see an ID specialist ───────────────────────── */
export function WhenToConsult() {
  return (
    <section id="when" aria-labelledby="when-title" className="py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <Eyebrow>Is it time?</Eyebrow>
          <SectionTitle id="when-title" className="mt-4">
            {c.when.title}
          </SectionTitle>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">{c.when.intro}</p>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">
            <Check className="size-4" aria-hidden /> {c.when.note}
          </p>
          <Photo
            src="/images/bedside-consult.jpg"
            alt="A specialist talking with a patient at the bedside"
            className="mt-10 aspect-4/3 rounded-3xl"
          />
        </div>
        <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7 lg:pt-14">
          {c.when.items.map((item, i) => (
            <li key={item} className="reveal flex gap-4 rounded-3xl border border-line bg-white p-5 transition-colors hover:border-teal-700/40">
              <span className="display text-sm font-semibold text-teal-700 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[15px] leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Expertise ───────────────────────── */
export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="exp-title" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="reveal max-w-2xl">
            <Eyebrow>Areas of focus</Eyebrow>
            <SectionTitle id="exp-title" className="mt-4">
              What I treat
            </SectionTitle>
          </div>
          <p className="reveal max-w-md text-muted">
            These are the areas I see most, from the first consultation to recovery.
          </p>
        </div>

        <Photo
          src="/images/infection-banner.jpg"
          alt=""
          className="reveal mt-12 h-[260px] rounded-[28px] md:h-[320px]"
          imgClassName="-scale-x-100 object-[30%_50%]"
        >
          <div className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-navy-900/60 to-transparent" />
          <div className="relative flex h-full max-w-xl flex-col justify-end p-7 text-white md:p-10">
            <p className="eyebrow text-teal-100">Infectious Diseases</p>
            <p className="display mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-tight">
              Every kind of infection, in every kind of patient.
            </p>
          </div>
        </Photo>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.expertise.map(({ icon: Icon, title, text, id }) => (
            <li key={id} id={id} className="reveal group flex flex-col rounded-3xl bg-white p-7 transition-shadow duration-300 hover:shadow-soft">
              <span className="grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-white">
                <Icon className="size-[22px]" aria-hidden />
              </span>
              <h3 className="display mt-6 text-[22px] font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{text}</p>
              <a href="#book" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                Book a consultation <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <p className="reveal mt-8 rounded-3xl border border-dashed border-navy-900/15 px-6 py-5 text-[15px] leading-relaxed text-muted">
          {c.alsoTreat}
        </p>
      </Container>
    </section>
  );
}

/* ───────────────────────── Adult vaccination promo (links to its own landing page) ───────────────────────── */
export function VaxPromo() {
  const chips = ["Flu", "Pneumonia", "Shingles", "Hepatitis B", "HPV", "Tdap", "Travel"];
  return (
    <section aria-labelledby="vaxp-title" className="py-16 md:py-24">
      <Container>
        <div className="reveal relative overflow-hidden rounded-[32px] bg-teal-700 text-white">
          <MicrobePattern className="pointer-events-none absolute -right-16 -top-16 w-[480px] text-white/[0.08]" />
          <div className="relative grid items-center gap-10 px-6 py-12 md:px-12 md:py-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-teal-100">
                <ShieldCheck className="size-4" aria-hidden /> Adult Vaccination Programme
              </p>
              <h2 id="vaxp-title" className="display mt-4 text-[clamp(2rem,4vw,3.25rem)] font-light">
                Vaccines aren&apos;t only for children.
              </h2>
              <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-white/80">
                A personal vaccination plan for adults, based on your age, health, work and travel. Especially useful if you are over 50, have diabetes or a chronic illness, have low immunity, or are planning a pregnancy or travel.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/adult-vaccination/" variant="light" arrow>
                  Explore the programme
                </Button>
                <Button href={links.vaccination} variant="ghost" external>
                  <WhatsAppIcon className="size-5" /> Ask on WhatsApp
                </Button>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end" aria-label="Vaccines covered">
              {chips.map((ch) => (
                <li key={ch} className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[15px] font-medium backdrop-blur">
                  {ch}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pb-16 md:pb-24">
      <Container className="grid items-start gap-12 lg:grid-cols-12">
        <div className="reveal lg:sticky lg:top-28 lg:col-span-5">
          <Portrait src={site.portraitAbout} alt={`${site.name} in consultation`} className="aspect-[4/5] w-full" />
        </div>
        <div className="lg:col-span-7">
          <div className="reveal">
            <Eyebrow>{c.about.eyebrow}</Eyebrow>
            <SectionTitle id="about-title" className="mt-4">
              {c.about.title}
            </SectionTitle>
          </div>
          <div className="reveal mt-8 space-y-5 text-[17px] leading-relaxed text-muted">
            {c.about.paras.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <blockquote className="reveal mt-10 border-l-2 border-teal-500 pl-6">
            <p className="display text-[26px] font-light leading-snug text-navy-900">“{c.about.quote}”</p>
          </blockquote>

        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Know your doctor (academics, CV, awards, publications) ───────────────────────── */
export function KnowDoctor() {
  const cvHref = profile.cvUrl ?? `${links.mail}?subject=${encodeURIComponent("Request for CV")}`;
  return (
    <section id="know" aria-labelledby="know-title" className="bg-surface py-16 md:py-24">
      <Container className="grid items-start gap-10 lg:grid-cols-12">
        {/* Profile card */}
        <aside className="reveal overflow-hidden rounded-[32px] bg-navy-900 text-white lg:sticky lg:top-28 lg:col-span-4">
          <div className="relative h-64 overflow-hidden bg-linear-to-br from-navy-800 via-navy-900 to-teal-700">
            <MicrobePattern className="absolute -right-12 -top-8 w-[120%] text-white/[0.07]" />
            <div className="absolute inset-x-[18%] bottom-0 h-[78%] rounded-t-full bg-white/10" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-doctor.webp"
              alt=""
              width={697}
              height={1040}
              loading="lazy"
              className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto object-contain object-bottom"
            />
          </div>
          <div className="p-7">
            <p className="display text-2xl font-semibold tracking-[-0.02em]">{site.name}</p>
            <p className="mt-1 text-sm text-white/70">{site.role}, {site.hospitalShort}</p>
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {profile.highlights.map((h) => (
                <li key={h.value} className="rounded-2xl bg-white/[0.06] p-3">
                  <span className="display block text-xl font-semibold">{h.value}</span>
                  <span className="mt-1 block text-[11px] leading-snug text-white/60">{h.label}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt><BadgeCheck className="mt-0.5 size-4 text-teal-100" aria-label="Registration" /></dt>
                <dd className="text-white/80">{profile.registration}</dd>
              </div>
              <div className="flex gap-3">
                <dt><Languages className="mt-0.5 size-4 text-teal-100" aria-label="Languages" /></dt>
                <dd className="text-white/80">{profile.languages}</dd>
              </div>
            </dl>
            <p className="eyebrow mt-6 text-[11px] text-teal-100">Memberships</p>
            <ul className="mt-2 space-y-1.5 text-sm text-white/80">
              {profile.memberships.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button href={cvHref} variant="light" external={!!profile.cvUrl}>
                <FileText className="size-4" aria-hidden /> {profile.cvUrl ? "Download CV" : "Request CV"}
              </Button>
              <Button href={site.social.linkedin} variant="ghost" external>
                <LinkedInIcon className="size-4" /> LinkedIn
              </Button>
            </div>
          </div>
        </aside>

        {/* Record */}
        <div className="min-w-0 lg:col-span-8">
          <div className="reveal">
            <Eyebrow>{profile.eyebrow}</Eyebrow>
            <SectionTitle id="know-title" className="mt-4">
              {profile.title}
            </SectionTitle>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-muted">{profile.intro}</p>
          </div>
          <div className="reveal mt-10">
            <KnowTabs />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-5">
            <div className="reveal rounded-[28px] bg-white p-7 md:col-span-3">
              <p className="eyebrow text-[11px] text-teal-700">Academic interests</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((it) => (
                  <li key={it} className="rounded-full bg-surface px-3.5 py-1.5 text-[13px] font-medium text-navy-900">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal flex flex-col justify-between gap-5 rounded-[28px] bg-teal-700 p-7 text-white md:col-span-2">
              <p className="display text-[22px] font-light leading-snug">Conferences, CMEs, podcasts and media on infections.</p>
              <a
                href={`${links.mail}?subject=${encodeURIComponent("Speaking / media invitation")}`}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline"
              >
                Invite to speak <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Process ───────────────────────── */
export function Process() {
  return (
    <section aria-labelledby="proc-title" className="pb-16 md:pb-24">
      <Container>
        <div className="rounded-[32px] bg-soft px-6 py-12 md:px-12 md:py-16">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Your first visit</Eyebrow>
              <SectionTitle id="proc-title" className="mt-4">
                What to expect
              </SectionTitle>
            </div>
            <Button href="#book" arrow>
              Book appointment
            </Button>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Photo
            src="/images/consultation.jpg"
            alt="A doctor going through reports with a patient during a consultation"
            className="reveal aspect-4/3 rounded-3xl lg:col-span-4 lg:aspect-auto lg:min-h-[420px]"
          />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {c.process.map((s, i) => (
              <li key={s.t} className="reveal border-t border-navy-900/15 pt-6">
                <span className="display block text-[56px] font-extralight leading-none text-teal-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── For referring doctors ───────────────────────── */
export function Refer() {
  return (
    <section id="refer" aria-labelledby="refer-title" className="pb-16 md:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-navy-900 px-6 py-12 text-white md:px-12 md:py-16">
          <MicrobePattern className="pointer-events-none absolute -right-20 -top-10 w-[460px] text-white/[0.07]" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <p className="eyebrow text-teal-100">{c.refer.eyebrow}</p>
              <h2 id="refer-title" className="display mt-4 text-[clamp(2rem,4vw,3.25rem)] font-light">
                {c.refer.title}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-white/75">{c.refer.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={links.referral} variant="light" external arrow>
                  Refer on WhatsApp
                </Button>
                <Button href={`${links.mail}?subject=${encodeURIComponent("Patient referral")}`} variant="ghost">
                  <Mail className="size-4" aria-hidden /> Email a referral
                </Button>
              </div>
            </div>
            <ol className="reveal grid content-center gap-3">
              <li aria-hidden>
                <Photo src="/images/referral-team.jpg" alt="" className="mb-2 aspect-video rounded-2xl" />
              </li>
              {c.refer.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="display grid size-10 shrink-0 place-items-center rounded-full bg-teal-500 text-sm font-semibold text-navy-950">
                    {i + 1}
                  </span>
                  <span className="text-[15px] text-white/85">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Academics ───────────────────────── */
export function Academics() {
  return (
    <section aria-labelledby="acad-title" className="bg-surface py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <Eyebrow>Academic work</Eyebrow>
            <SectionTitle id="acad-title" className="mt-4">
              {c.academics.title}
            </SectionTitle>
            <p className="mt-6 text-[17px] leading-relaxed text-muted">{c.academics.text}</p>
            <ul className="mt-8 space-y-3">
              {c.academics.items.map((it) => (
                <li key={it} className="flex gap-3 text-[15px]">
                  <Check className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden /> {it}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={site.social.linkedin} variant="outline" external>
                <LinkedInIcon className="size-4 text-[#0a66c2]" /> Follow on LinkedIn
              </Button>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <li aria-hidden className="reveal">
              <Photo src="/images/lab-research.jpg" alt="" className="h-full min-h-[220px] rounded-3xl" />
            </li>
            {c.academics.stats.map((s) => (
              <li
                key={s.tag}
                className="reveal flex min-h-[220px] flex-col justify-between rounded-3xl bg-white p-7"
              >
                <span className="self-end rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">{s.tag}</span>
                <span>
                  <span className="display block text-[clamp(3rem,6vw,4.5rem)] font-light leading-none text-navy-900">{s.value}</span>
                  <span className="mt-3 block max-w-[30ch] text-sm text-muted">{s.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Testimonials (carousel; consented, experience only) ───────────────────────── */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="rev-title" className="py-16 md:py-24">
      <Container>
        <div className="reveal mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Patient experiences</Eyebrow>
            <SectionTitle id="rev-title" className="mt-4">
              What patients and families say
            </SectionTitle>
          </div>
          <p className="max-w-md text-muted">In their own words, about what the care felt like.</p>
        </div>
        <div className="reveal">
          <TestimonialCarousel />
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="pb-16 md:pb-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-4">
          <Eyebrow>FAQs</Eyebrow>
          <SectionTitle id="faq-title" className="mt-4">
            Questions patients often ask
          </SectionTitle>
          <p className="mt-6 text-muted">
            Have a different question?{" "}
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-4">
              Message on WhatsApp
            </a>
            .
          </p>
        </div>
        <div className="lg:col-span-8">
          {c.faqs.map((f) => (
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

/* ───────────────────────── Health tips ───────────────────────── */
export function Tips() {
  return (
    <section aria-labelledby="tips-title" className="bg-soft py-16 md:py-24">
      <Container>
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Health tips</Eyebrow>
            <SectionTitle id="tips-title" className="mt-4">
              {c.tips.title}
            </SectionTitle>
            <p className="mt-4 max-w-xl text-muted">{c.tips.text}</p>
          </div>
          <div className="flex gap-2">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-12 place-items-center rounded-full border border-line bg-white hover:border-navy-900/40">
              <InstagramIcon className="size-5" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="grid size-12 place-items-center rounded-full border border-line bg-white hover:border-navy-900/40">
              <YouTubeIcon className="size-5" />
            </a>
          </div>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {c.tips.items.map((t) => (
            <li key={t.title} className="reveal group flex flex-col overflow-hidden rounded-3xl bg-white">
              <Photo
                src={t.img}
                alt=""
                className="aspect-16/10"
                imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
              >
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-700 backdrop-blur">
                  {t.tag}
                </span>
              </Photo>
              <div className="flex flex-1 flex-col p-7">
              <h3 className="display text-[22px] font-semibold leading-snug tracking-[-0.02em]">{t.title}</h3>
              <p className="mt-auto flex items-center justify-between pt-5 text-sm text-muted">
                <span>{t.lang}</span>
                <span className="font-medium">Video coming soon</span>
              </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Book / contact ───────────────────────── */
export function Book() {
  return (
    <section id="book" aria-labelledby="book-title" className="py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="reveal rounded-[32px] border border-line p-6 md:p-10 lg:col-span-7">
          <Eyebrow>Appointments</Eyebrow>
          <SectionTitle id="book-title" className="mt-4">
            Book a consultation
          </SectionTitle>
          <p className="mt-4 mb-8 text-muted">
            Share a few details and we&apos;ll confirm your slot. Please don&apos;t include sensitive medical details here.
          </p>
          <AppointmentForm />
        </div>

        <div className="reveal flex flex-col gap-4 lg:col-span-5">
          <div className="overflow-hidden rounded-[32px] bg-navy-900 text-white">
            <Photo src="/images/hospital.jpg" alt="Hospital reception area" className="aspect-21/9">
              <div className="absolute inset-0 bg-linear-to-t from-navy-900 via-navy-900/20 to-transparent" />
            </Photo>
            <div className="p-7 pt-2 md:p-9 md:pt-3">
            <p className="eyebrow text-teal-100">Consults at</p>
            <p className="display mt-3 text-2xl font-light leading-snug">{site.hospital}</p>
            <address className="mt-2 not-italic text-white/70">
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </address>
            <dl className="mt-7 space-y-4 text-[15px]">
              <div className="flex gap-3">
                <dt><Clock className="mt-0.5 size-4 text-teal-100" aria-label="OPD hours" /></dt>
                <dd>{site.opd}</dd>
              </div>
              <div className="flex gap-3">
                <dt><Phone className="mt-0.5 size-4 text-teal-100" aria-label="Phone" /></dt>
                <dd><a href={links.tel} className="hover:underline">{site.phoneDisplay}</a></dd>
              </div>
              <div className="flex gap-3">
                <dt><Mail className="mt-0.5 size-4 text-teal-100" aria-label="Email" /></dt>
                <dd><a href={links.mail} className="hover:underline">{site.email}</a></dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={links.whatsapp} variant="light" external>
                <WhatsAppIcon className="size-5 text-[#1da851]" /> WhatsApp
              </Button>
              <Button href={links.maps} variant="ghost" external>
                <MapPin className="size-4" aria-hidden /> Directions
              </Button>
            </div>
            </div>
          </div>
          <MapEmbed />
          <p className="flex gap-3 rounded-2xl bg-[#fdf1f0] p-4 text-sm text-[#8f1c19]">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            In an emergency, please go to the nearest hospital emergency department.
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
export function Footer() {
  const socials = [
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  ];
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-28 pt-16 text-white/70 md:pb-10">
      <MicrobePattern className="pointer-events-none absolute -bottom-24 -right-16 w-[420px] text-white/[0.04]" />
      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-2xl font-semibold tracking-[-0.02em] text-white">{site.name}</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-teal-100">Infectious Diseases Specialist</p>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              {site.role}, {site.hospital}, {site.city}. MD & DM (Infectious Diseases), AIIMS New Delhi.
            </p>
            <ul className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10">
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-white">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[...c.nav, { label: "Book a consultation", href: "/#book" }, { label: "Privacy notice", href: "/privacy/" }].map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-white">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="eyebrow text-white">Contact</p>
            <address className="mt-4 space-y-2.5 text-[15px] not-italic">
              <p>{site.hospital}<br />{site.address.street}, {site.address.locality} {site.address.postalCode}</p>
              <p><a href={links.tel} className="hover:text-white">{site.phoneDisplay}</a></p>
              <p><a href={links.mail} className="hover:text-white">{site.email}</a></p>
            </address>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-[13px] leading-relaxed text-white/50">
          <p>{c.disclaimer}</p>
          <p className="mt-3">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
