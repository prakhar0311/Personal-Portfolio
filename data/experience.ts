/** Experience and education, taken from the resume. */

export type TimelineKind = "work" | "research" | "education";

export type TimelineItem = {
  kind: TimelineKind;
  role: string;
  org: string;
  period: string;
  location?: string;
  points: string[];
};

export const experience: TimelineItem[] = [
  {
    kind: "work",
    role: "AR Developer Extern",
    org: "Snap Inc.",
    period: "Mar 2024 to Apr 2024",
    points: [
      "Developed an AR Lens using Snap Studio with ML-based object detection and real-time rendering techniques.",
      "Optimized application performance by improving memory usage and rendering efficiency.",
      "Debugged application behavior, tested user interactions, and collaborated to deliver a reliable user experience.",
    ],
  },
  {
    kind: "work",
    role: "Software Developer Intern",
    org: "Etherea",
    period: "Aug 2023 to May 2024",
    points: [
      "Developed responsive React.js components for web and mobile platforms and integrated REST APIs to deliver production-ready features.",
      "Implemented Firebase Authentication and real-time database synchronization while collaborating with designers to improve accessibility and user experience.",
    ],
  },
  {
    kind: "research",
    role: "Software Research Assistant",
    org: "Arizona State University",
    period: "May 2022 to Dec 2022",
    points: [
      "Designed and implemented optimized algorithms in C++ and Python to improve the efficiency of 3D printing workflows.",
      "Automated data processing pipelines for material forecasting using large real-world datasets.",
      "Performed performance optimization, testing, and technical documentation to improve the reliability of internal research tools.",
    ],
  },
];

export const education: TimelineItem = {
  kind: "education",
  role: "Bachelor of Science, Computer Science",
  org: "Arizona State University",
  period: "Aug 2020 to May 2024",
  location: "Tempe, AZ, USA",
  points: ["GPA 3.60 / 4.00"],
};
