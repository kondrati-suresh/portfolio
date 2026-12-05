import type { Metadata } from "next";
import {
  Alex_Brush,
  Bodoni_Moda,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const alexBrush = Alex_Brush({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://kondrati-suresh.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kondrati Suresh — AI/ML, Python Backend & Embedded Developer",
    template: "%s | Kondrati Suresh",
  },
  description:
    "Official portfolio of Kondrati Suresh — CSE (AI & ML) undergraduate, Assistant Mentor at AICTE IDEA Lab, and former Student Trainee at CSIR–CSIO, Chennai.",
  keywords: [
    "Kondrati Suresh",
    "Suresh Kondrati",
    "Kondrati Suresh Portfolio",
    "AI ML Developer Chennai",
    "AICTE IDEA Lab Assistant Mentor",
    "CSIR-CSIO Student Trainee",
    "Python Flask Developer",
    "Vel Tech High Tech",
  ],
  authors: [{ name: "Kondrati Suresh", url: siteUrl }],
  creator: "Kondrati Suresh",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Kondrati Suresh Portfolio",
    title: "Kondrati Suresh — AI/ML, Python Backend & Embedded Developer",
    description:
      "Official portfolio of Kondrati Suresh — AI/ML, Python, PyTorch, MATLAB, and embedded systems developer.",
    images: [
      {
        url: "/images/suresh-portrait.jpg",
        width: 896,
        height: 1200,
        alt: "Kondrati Suresh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kondrati Suresh — Portfolio",
    description:
      "Official portfolio of Kondrati Suresh — CSE (AI & ML) undergraduate, Assistant Mentor at AICTE IDEA Lab, and former CSIR–CSIO Student Trainee.",
    images: ["/images/suresh-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { personal } = portfolioData;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    url: siteUrl,
    image: `${siteUrl}/images/suresh-portrait.jpg`,
    email: `mailto:${personal.email}`,
    jobTitle: "AI/ML & Python Backend Developer · Assistant Mentor",
    worksFor: {
      "@type": "Organization",
      name: "AICTE IDEA Lab",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College",
      },
      {
        "@type": "HighSchool",
        name: "Terapanth Jain Vidyalaya Matriculation Higher Secondary School",
      },
      {
        "@type": "EducationalOrganization",
        name: "Kendriya Vidyalaya",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
    sameAs: [personal.linkedin, personal.github],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${bodoniModa.variable} ${cormorant.variable} ${alexBrush.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#070707] text-[#F2F2F2] flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
