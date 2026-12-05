export type JourneyKind = "focus" | "work" | "education";

export interface JourneyEntry {
  id: string;
  kind: JourneyKind;
  /** Small mono label above the title */
  label: string;
  title: string;
  /** Company / school / short context */
  subtitle: string;
  /** Shown after the subtitle, e.g. "September 2025 – May 2026" */
  period?: string;
  description?: string;
  bullets?: ReadonlyArray<string>;
  tags?: ReadonlyArray<string>;
}

/* To add an entry, copy one object below. Order = top to bottom. */
export const journey: ReadonlyArray<JourneyEntry> = [
  {
    id: "focus",
    kind: "focus",
    label: "Current focus",
    title: "Independent full-stack development",
    subtitle: "Personal projects",
    period: "ongoing",
    description:
      "Exploring end-to-end application development: accessible interfaces, secure workflows, REST APIs, and considered data models.",
    tags: ["Building", "Learning", "Improving"],
  },
  {
    id: "al-arcade",
    kind: "work",
    label: "Experience",
    title: "Software Developer",
    subtitle: "Al-Arcade",
    period: "September 2025 – May 2026",
    bullets: [
      "Developed and customized WordPress websites using Elementor, WooCommerce, and LearnDash, and enhanced existing site functionality.",
      "Contributed to a React-based project, implementing frontend features and improving application functionality.",
      "Assisted with Node.js backend development and resolved a refresh-token authentication issue, improving session handling and reliability.",
    ],
    tags: ["WordPress", "WooCommerce", "React", "Node.js"],
  },
  {
    id: "web-master",
    kind: "work",
    label: "Experience",
    title: "Front-End Intern",
    subtitle: "Web Master",
    period: "September 2024 – December 2024",
    bullets: [
      "Developed a responsive landing page using HTML, CSS, and JavaScript.",
      "Built an e-commerce application using React, implementing interactive frontend features.",
      "Built a shopping cart with vanilla JavaScript and DOM manipulation, updating items in the browser without page reloads.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: "digital-egypt-pioneers",
    kind: "work",
    label: "Experience",
    title: "Front-End Intern",
    subtitle: "Digital Egypt Pioneers",
    period: "April 2024 – October 2024",
    bullets: [
      "Completed four frontend projects using HTML, CSS, JavaScript, React, and Bootstrap, applying responsive design principles and API integration.",
    ],
    tags: ["React", "Bootstrap", "REST APIs"],
  },
  {
    id: "education",
    kind: "education",
    label: "Education",
    title: "B.Sc. in Computer Science",
    subtitle: "Ain Shams University · Information Systems Department",
    description:
      "Built a foundation in computing, software principles, and the analytical thinking behind reliable digital systems.",
    tags: ["GPA 3.6 / 4.0"],
  },
];