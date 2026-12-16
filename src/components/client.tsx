"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, X, Phone, CalendarCheck, MapPin } from "lucide-react";
import { nav } from "@/data/content";
import { site, links } from "@/data/site";
import { Button, WhatsAppIcon } from "@/components/ui";

/** One shared IntersectionObserver for every `.reveal` element. */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "border-b border-line bg-white/85 backdrop-blur-md" : "border-b border-transparent bg-white",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <span className="display grid size-10 place-items-center rounded-full bg-navy-900 text-[15px] font-semibold tracking-[-0.04em] text-white">
            NR
          </span>
          <span className="leading-tight">
            <span className="display block text-[17px] font-semibold tracking-[-0.02em]">{site.name}</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-700">
              Infectious Diseases
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium text-muted">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-navy-900">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href="#book" arrow>
            Book consultation
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu className="size-5" />
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={clsx(
          "fixed inset-0 z-50 bg-white transition-opacity duration-200 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
      >
        <div className="flex h-[72px] items-center justify-between px-5">
          <span className="display text-[17px] font-semibold">{site.name}</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full border border-line"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>
        <ul className="px-5 pt-6">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-line">
              <a href={n.href} onClick={() => setOpen(false)} className="display block py-5 text-3xl font-light">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-5 pt-8">
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="flex min-h-14 items-center justify-center rounded-full bg-navy-900 text-base font-semibold text-white"
          >
            Book consultation
          </a>
        </div>
      </div>
    </header>
  );
}

export function MobileCtaBar() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const target = document.getElementById("book");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const item = "flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-[12px] font-semibold";
  return (
    <div
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2 backdrop-blur-md transition-transform duration-300 md:hidden",
        "pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        hide && "translate-y-full",
      )}
    >
      <div className="flex gap-2">
        <a href={links.tel} className={clsx(item, "bg-soft text-navy-900")}>
          <Phone className="size-[18px]" aria-hidden />
          Call
        </a>
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={clsx(item, "bg-soft text-navy-900")}>
          <WhatsAppIcon className="size-[18px] text-[#1da851]" />
          WhatsApp
        </a>
        <a href="#book" className={clsx(item, "bg-navy-900 text-white")}>
          <CalendarCheck className="size-[18px]" aria-hidden />
          Book
        </a>
      </div>
    </div>
  );
}

/** Static-site form: composes a WhatsApp or email message, no backend required. */
export function AppointmentForm() {
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    const lines = [
      `Hello, I would like to book a consultation with ${site.name}.`,
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      d.get("age") ? `Patient age: ${d.get("age")}` : "",
      `Visit type: ${d.get("mode")}`,
      d.get("date") ? `Preferred date: ${d.get("date")}` : "",
      d.get("concern") ? `Concern: ${d.get("concern")}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  function send(form: HTMLFormElement, via: "whatsapp" | "email") {
    if (!form.reportValidity()) {
      setError("Please fill in the highlighted fields.");
      return;
    }
    setError("");
    const msg = compose(form);
    if (via === "whatsapp") {
      window.open(links.buildWhatsapp(msg), "_blank", "noopener");
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(msg)}`;
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-navy-900 placeholder:text-muted/70 transition-colors focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15";
  const label = "mb-1.5 block text-sm font-medium text-navy-900";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send(e.currentTarget, "whatsapp");
      }}
      className="grid gap-4 sm:grid-cols-2"
      noValidate
    >
      <div>
        <label htmlFor="f-name" className={label}>Full name</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>Phone number</label>
        <input id="f-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" pattern="[0-9+\s\-]{8,15}" className={field} />
      </div>
      <div>
        <label htmlFor="f-age" className={label}>Patient age <span className="font-normal text-muted">(optional)</span></label>
        <input id="f-age" name="age" inputMode="numeric" className={field} />
      </div>
      <div>
        <label htmlFor="f-date" className={label}>Preferred date <span className="font-normal text-muted">(optional)</span></label>
        <input id="f-date" name="date" type="date" className={field} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Visit type</legend>
        <div className="flex flex-wrap gap-2">
          {["OPD visit", "In-patient / ICU consult", "Video follow-up"].map((m, i) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="mode" value={m} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-teal-700">
                {m}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="f-concern" className={label}>Concern <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="f-concern" name="concern" rows={3} className={field} placeholder="e.g. fever for 3 weeks" />
      </div>
      <label className="flex items-start gap-3 text-sm text-muted sm:col-span-2">
        <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-navy-900" />
        <span>I agree to be contacted about my appointment. My details are used only for this request.</span>
      </label>
      {error && <p className="text-sm font-medium text-[#b4231f] sm:col-span-2" role="alert">{error}</p>}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-navy-900 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-navy-700">
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={(e) => {
            const form = e.currentTarget.form;
            if (form) send(form, "email");
          }}
          className="inline-flex min-h-12 items-center rounded-full border border-navy-900/15 px-6 text-[15px] font-semibold transition-colors hover:border-navy-900/40"
        >
          Send by email
        </button>
      </div>
    </form>
  );
}

/** Google Map that only loads after a click (keeps the page fast). */
export function MapEmbed() {
  const [show, setShow] = useState(false);
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-soft">
      {show ? (
        <iframe
          title={`Map: ${site.hospital}`}
          src={links.mapsEmbed}
          className="absolute inset-0 size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          type="button"
          onClick={() => setShow(true)}
          className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_center,#ffffff_0,#e8edf3_70%)]"
        >
          <svg className="absolute inset-0 size-full text-line" aria-hidden>
            <defs>
              <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0v32" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <span className="relative flex flex-col items-center gap-3 text-sm font-semibold">
            <span className="grid size-12 place-items-center rounded-full bg-navy-900 text-white shadow-soft">
              <MapPin className="size-5" aria-hidden />
            </span>
            Load map
          </span>
        </button>
      )}
    </div>
  );
}
