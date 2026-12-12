/**
 * Personal details for the portfolio.
 * Source of truth: the private resume in /reference (never committed).
 * Anything marked PLACEHOLDER still needs a real value.
 */

export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Email";
  href: string;
  handle: string;
};

export const site = {
  name: "Prakhar Ghirnikar",
  shortName: "PG",
  role: "Full Stack, AI & iOS Developer",
  location: "Arizona State University alum",
  headline: "Building Digital Experiences Through Code.",
  intro:
    "Computer Science graduate from Arizona State University specializing in iOS Development, Full-Stack Engineering, Backend Systems, and AI-powered applications.",
  description:
    "Portfolio of Prakhar Ghirnikar, Computer Science graduate from Arizona State University and full-stack developer working across Swift/SwiftUI, React.js, Python (FastAPI) and PostgreSQL, with LLM integration via the OpenAI API.",
  /**
   * Public site URL used for canonical/Open Graph URLs.
   * Set NEXT_PUBLIC_SITE_URL in your hosting provider once the domain is known.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "Gprakhar0311@gmail.com",
  /**
   * Resume download. Keep /reference private: to offer a download, place a
   * copy you are happy to publish at public/resume.pdf and set available: true.
   */
  resume: {
    href: "/resume.pdf",
    available: false,
  },
  /**
   * Cut-out "sticker" photos for the About section (transparent background,
   * white outline); clicking the frame swaps to the next pose.
   */
  photos: [
    {
      src: "/images/about/graduation-walkway-cutout.webp",
      alt: "Cut-out of Prakhar in a white shirt, tie and gold stole, holding his Arizona State University diploma",
      caption: "Diploma in hand",
    },
    {
      src: "/images/about/graduation-stadium-cutout.webp",
      alt: "Cut-out of Prakhar in a maroon graduation gown and gold stole, holding his diploma",
      caption: "Commencement night",
    },
    {
      src: "/images/about/canyon-overlook-cutout.webp",
      alt: "Cut-out of Prakhar in sunglasses, a rust t-shirt and white shorts",
      caption: "Canyon overlook",
    },
    {
      src: "/images/about/canyon-river-cutout.webp",
      alt: "Cut-out of Prakhar in a cap, sunglasses, olive jacket and dark joggers",
      caption: "By the river",
    },
  ],
  /** Illustrated avatar, used in the navbar badge. */
  avatar: {
    src: "/images/avatar-256.png",
    alt: "Illustrated avatar of Prakhar Ghirnikar, smiling, with glasses and a light grey t-shirt",
  },
} as const;

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/prakhar0311",
    handle: "prakhar0311",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/pghirnik0311/",
    handle: "pghirnik0311",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];
