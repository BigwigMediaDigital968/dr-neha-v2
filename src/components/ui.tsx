import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, SVGProps } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>;
}

/** Plain responsive photo (static export: images are pre-sized in /public/images). */
export function Photo({
  src,
  alt,
  className,
  imgClassName,
  priority,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={clsx("relative overflow-hidden bg-surface", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={clsx("absolute inset-0 size-full object-cover", imgClassName)}
      />
      {children}
    </div>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost";
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", arrow, className, external }: BtnProps) {
  const styles = {
    primary: "bg-navy-900 text-white hover:bg-navy-700",
    outline: "border border-navy-900/15 bg-white text-navy-900 hover:border-navy-900/40",
    light: "bg-white text-navy-900 hover:bg-teal-50",
    ghost: "border border-white/25 text-white hover:bg-white/10",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={clsx(
        "group inline-flex min-h-12 items-center gap-3 rounded-full py-2 text-[15px] font-semibold transition-colors duration-200",
        arrow ? "pl-6 pr-2" : "px-6",
        styles,
        className,
      )}
    >
      {children}
      {arrow && (
        <span
          className={clsx(
            "grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45",
            variant === "primary" || variant === "ghost" ? "bg-white text-navy-900" : "bg-navy-900 text-white",
          )}
        >
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      )}
    </a>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={clsx("eyebrow inline-flex items-center gap-2 text-teal-700", className)}>
      <span className="h-px w-6 bg-current" aria-hidden />
      {children}
    </p>
  );
}

export function SectionTitle({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={clsx("display text-[clamp(2rem,4vw,3.25rem)] font-light text-navy-900", className)}>
      {children}
    </h2>
  );
}

/** Abstract microbe / cell motif, drawn in currentColor. Purely decorative. */
export function MicrobePattern({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" className={className} aria-hidden>
      <circle cx="300" cy="90" r="46" strokeWidth="1.5" />
      <circle cx="300" cy="90" r="20" strokeWidth="1.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={300 + Math.cos(a) * 46}
            y1={90 + Math.sin(a) * 46}
            x2={300 + Math.cos(a) * 60}
            y2={90 + Math.sin(a) * 60}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
      <rect x="60" y="250" width="110" height="38" rx="19" strokeWidth="1.5" transform="rotate(-24 115 269)" />
      <rect x="190" y="300" width="80" height="28" rx="14" strokeWidth="1.5" transform="rotate(18 230 314)" />
      <circle cx="90" cy="110" r="10" strokeWidth="1.5" />
      <circle cx="122" cy="128" r="10" strokeWidth="1.5" />
      <circle cx="150" cy="150" r="10" strokeWidth="1.5" />
      <circle cx="340" cy="300" r="8" strokeWidth="1.5" />
      <circle cx="360" cy="330" r="5" strokeWidth="1.5" />
      <path d="M30 360c30-20 60 20 90 0s60 20 90 0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Portrait placeholder that looks intentional until the real photo is supplied. */
export function Portrait({
  src,
  alt,
  className,
  priority,
  cutout,
}: {
  src: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Transparent-background photo: stands on the frame's bottom edge instead of being cropped. */
  cutout?: boolean;
}) {
  return (
    <div className={clsx("relative overflow-hidden rounded-[28px] bg-linear-to-br from-navy-900 via-navy-800 to-teal-700", className)}>
      {src && cutout ? (
        <>
          <MicrobePattern className="absolute -right-10 -top-6 w-[110%] text-white/10" />
          <div className="absolute inset-x-[10%] bottom-0 h-[70%] rounded-t-full bg-white/10" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={697}
            height={1040}
            className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain object-bottom drop-shadow-[0_20px_30px_rgb(11_23_48/0.45)]"
            fetchPriority={priority ? "high" : undefined}
          />
        </>
      ) : src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-cover"
          fetchPriority={priority ? "high" : undefined}
        />
      ) : (
        <>
          <MicrobePattern className="absolute -right-10 -top-6 w-[110%] text-white/10" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center text-white">
              <span className="display block text-[clamp(4.5rem,10vw,7.5rem)] font-extralight leading-none tracking-[-0.06em]">
                NRP
              </span>
              <span className="eyebrow mt-4 block text-white/60">Portrait coming soon</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** Small virus mark used as the specialty glyph. */
export const VirusGlyph = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden {...p}>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
  </svg>
);

/* Brand icons (lucide no longer ships these). */
type IconProps = SVGProps<SVGSVGElement>;
export const WhatsAppIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.32-1.96 1.37-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82s.7-2 .95-2.27c.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.79 1.94.86 2.08.07.14.11.3.02.48-.09.18-.14.3-.27.46l-.41.48c-.14.14-.28.29-.12.56.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.06.11.06.66-.18 1.32Z" />
  </svg>
);
export const LinkedInIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75ZM9.5 9.75h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.65V21h-4V9.75Z" />
  </svg>
);
export const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
export const YouTubeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
  </svg>
);
export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.55V4.63A20.7 20.7 0 0 0 14.25 4.5c-2.24 0-3.78 1.37-3.78 3.88v2.18H7.94v2.94h2.53V21h3.03Z" />
  </svg>
);
