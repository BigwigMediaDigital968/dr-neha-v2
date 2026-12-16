import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Header, MobileCtaBar } from "@/components/client";
import { UtilityBar, Footer } from "@/components/sections";
import { Container, Eyebrow, MicrobePattern } from "@/components/ui";
import { site } from "@/data/site";
import { privacy } from "@/data/privacy";

export const metadata: Metadata = {
  title: `Privacy notice | ${site.name}`,
  description: "How personal data shared through this website is used and protected, and how to exercise your rights.",
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
};

export default function Privacy() {
  return (
    <>
      <UtilityBar />
      <Header />
      <main id="main" className="pb-16 md:pb-24">
        <section className="pt-3 md:pt-5" aria-labelledby="privacy-title">
          <Container>
            <div className="relative overflow-hidden rounded-[32px] bg-surface px-6 py-12 md:px-12 md:py-16">
              <MicrobePattern className="pointer-events-none absolute -right-20 -top-20 w-[420px] text-navy-900/[0.05]" />
              <Eyebrow>Privacy</Eyebrow>
              <h1 id="privacy-title" className="display mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-light text-navy-900">
                Privacy notice
              </h1>
              <p className="mt-4 text-muted">Last updated {privacy.updated}</p>
            </div>
          </Container>
        </section>

        <Container className="mt-12 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-[28px] bg-navy-900 p-7 text-white lg:sticky lg:top-28">
              <p className="flex items-center gap-2 text-sm font-semibold text-teal-100">
                <ShieldCheck className="size-4" aria-hidden /> In short
              </p>
              <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-white/85">
                {privacy.summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </aside>
          <article className="max-w-[68ch] lg:col-span-8">
            {privacy.sections.map((sec) => (
              <section key={sec.h} className="border-b border-line py-8 first:pt-0">
                <h2 className="display text-2xl font-semibold tracking-[-0.02em] text-navy-900">{sec.h}</h2>
                {sec.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-teal-700">
                    {sec.list.map((l) => (
                      <li key={l.slice(0, 30)}>{l}</li>
                    ))}
                  </ul>
                )}
                {sec.p?.map((p) => (
                  <p key={p.slice(0, 30)} className="mt-4 leading-relaxed text-muted">{p}</p>
                ))}
              </section>
            ))}
            <section className="pt-8">
              <h2 className="display text-2xl font-semibold tracking-[-0.02em] text-navy-900">Contact for privacy requests</h2>
              <p className="mt-4 leading-relaxed text-muted">
                {privacy.grievance.name} ·{" "}
                <a href={`mailto:${privacy.grievance.email}`} className="font-semibold text-teal-700 underline underline-offset-2">
                  {privacy.grievance.email}
                </a>
                . We aim to respond within the time the DPDP Rules allow.
              </p>
            </section>
          </article>
        </Container>
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
