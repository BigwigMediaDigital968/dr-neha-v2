import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { site } from "@/data/site";
import { buildJsonLd } from "@/lib/schema";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

const title = `${site.name} | Infectious Diseases Specialist in Gurugram`;
const description =
  "AIIMS-trained infectious diseases specialist at Fortis Memorial Research Institute, Gurugram. Care for prolonged fever, sepsis, TB, HIV and infections in low immunity.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "infectious disease specialist Gurugram",
    "infectious disease doctor Delhi NCR",
    "prolonged fever treatment Gurugram",
    "fever for 3 weeks doctor",
    "sepsis specialist Gurugram",
    "ICU infection specialist",
    "antibiotic resistance MDR infection treatment",
    "TB specialist Gurugram",
    "HIV specialist Gurugram",
    "infection specialist cancer transplant patients",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0f1e3d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
