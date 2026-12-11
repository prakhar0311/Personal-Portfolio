/** Skills verified against the resume's "Technical Skills" section. */

export type SkillGroupIcon =
  | "code"
  | "layout"
  | "server"
  | "smartphone"
  | "database"
  | "wrench";

export type SkillGroup = {
  title: string;
  icon: SkillGroupIcon;
  blurb: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    blurb: "From systems work to product code.",
    skills: ["Python", "Java", "JavaScript", "Swift", "SQL", "C++", "C", "HTML/CSS"],
  },
  {
    title: "Frontend",
    icon: "layout",
    blurb: "Responsive, accessible interfaces.",
    skills: ["React.js", "HTML/CSS", "JavaScript"],
  },
  {
    title: "Backend",
    icon: "server",
    blurb: "Secure APIs and data-driven services.",
    skills: ["FastAPI", "Flask", "SQLAlchemy", "REST APIs", "OAuth 2.0 / OIDC"],
  },
  {
    title: "Mobile Development",
    icon: "smartphone",
    blurb: "Native iOS, shipped to the App Store.",
    skills: ["SwiftUI", "UIKit", "SwiftData", "CoreData", "Xcode", "XCTest"],
  },
  {
    title: "Databases",
    icon: "database",
    blurb: "Relational design and real-time sync.",
    skills: ["PostgreSQL (Supabase, Row-Level Security)", "MySQL", "SQLite", "Firebase"],
  },
  {
    title: "Tools & Technologies",
    icon: "wrench",
    blurb: "Cloud, workflow and AI tooling.",
    skills: [
      "Git",
      "AWS",
      "Render",
      "Linux/Unix",
      "CI/CD",
      "VS Code",
      "OpenAI APIs",
      "LLM Structured Outputs",
      "Prompt Engineering",
      "NLP",
    ],
  },
];

/** Core computer-science foundations listed on the resume. */
export const coreCs = [
  "Data Structures & Algorithms",
  "OOP & Design Patterns",
  "MVVM",
  "Debugging",
  "Code Review",
];
