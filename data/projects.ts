/**
 * Projects. Descriptions come from the resume; nothing here is invented.
 * Links that are not available yet are left undefined and simply not shown.
 */

export type ProjectVisual = "astro" | "gradhire" | "wild";

export type ProjectLinks = {
  github?: string;
  live?: string;
  appStore?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  period?: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: ProjectLinks;
  visual: ProjectVisual;
  /** Accent pair for the card's visual treatment. */
  accent: [string, string];
  featured?: boolean;
  /** Short status shown on the preview, e.g. "In development". */
  status?: string;
  /** True when the details still need to be written by the owner. */
  pendingDetails?: boolean;
};

export const projects: Project[] = [
  {
    slug: "astrosphere",
    title: "AstroSphere",
    tagline: "AI-powered astrology app for iOS",
    status: "In development",
    description:
      "A global astrology app combining Western and Vedic astrology to deliver personalized birth charts, horoscope insights, compatibility analysis, and AI-powered astrological guidance.",
    highlights: [
      "SwiftUI app structured with MVVM and dependency injection.",
      "Supabase backend on PostgreSQL with Sign in with Apple and Google Sign-In.",
      "Gemini API for AI astrological guidance; premium subscriptions through StoreKit and RevenueCat.",
    ],
    tech: ["Swift", "SwiftUI", "MVVM", "Supabase", "Gemini API", "StoreKit"],
    links: {
      // PLACEHOLDER: appStore / github once available
    },
    visual: "astro",
    accent: ["#8b5cf6", "#22d3ee"],
  },
  {
    slug: "gradhire",
    title: "GradHire AI",
    tagline: "AI-powered job matching & resume tailoring for iOS",
    period: "Dec 2025 to Present",
    description:
      "A production iOS app on the App Store that matches entry-level job listings to a user's resume and generates ATS-friendly, one-page resumes tailored to each job.",
    highlights: [
      "FastAPI + PostgreSQL (Supabase) backend with Sign in with Apple/Google (OAuth 2.0/OIDC) and row-level security on every table.",
      "Server-enforced usage limits and an account deletion flow that revokes Apple tokens.",
      "Deterministic resume scoring and optimization pipeline on the OpenAI API with validated structured outputs, per-resume caching and guardrails against invented skills or metrics.",
      "New-grad job filter combining title rules, experience-requirement parsing and LLM classification to surface roles for 0 to 1 years of experience.",
    ],
    tech: ["Swift", "SwiftUI", "Python", "FastAPI", "PostgreSQL (Supabase)", "OpenAI API"],
    links: {
      appStore: "https://apps.apple.com/in/app/gradhire/id6762005438",
      // PLACEHOLDER: github: "https://github.com/prakhar0311/<repo>",
    },
    visual: "gradhire",
    accent: ["#6366f1", "#22d3ee"],
    featured: true,
  },
  {
    slug: "walk-into-the-wild",
    title: "Walk into The Wild",
    tagline: "Full-stack wildlife tourism booking platform",
    description:
      "A full-stack wildlife tourism booking platform with secure user authentication, session management and an end-to-end safari booking workflow, deployed on PythonAnywhere.",
    highlights: [
      "Role-based admin dashboards for destinations, safari packages, bookings and users using SQLAlchemy ORM and SQLite.",
      "Responsive frontend and secure CRUD operations over relational data models.",
    ],
    tech: ["Flask", "Python", "SQLAlchemy", "SQLite", "HTML", "CSS", "JavaScript"],
    links: {
      // PLACEHOLDER: live (PythonAnywhere URL) / github
    },
    visual: "wild",
    accent: ["#10b981", "#22d3ee"],
  },
];
