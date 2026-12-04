export interface Entry {
  label: string;
  to: string;
  group: "journey" | "ojt";
  date: string;
  summary: string;
}

export const entries: Entry[] = [
  {
    label: "First Year",
    to: "/journey/first-year",
    group: "journey",
    date: "2023",
    summary: "Foundations: programming basics and first projects.",
  },
  {
    label: "Second Year",
    to: "/journey/second-year",
    group: "journey",
    date: "2024",
    summary: "Data structures, databases, and teamwork.",
  },
  {
    label: "Third Year",
    to: "/journey/third-year",
    group: "journey",
    date: "2025",
    summary: "Web development and software engineering.",
  },
  {
    label: "Fourth Year",
    to: "/journey/fourth-year",
    group: "journey",
    date: "2026",
    summary: "Capstone and preparing for the industry.",
  },
  {
    label: "OJT Story 01",
    to: "/ojt/ojt-story-01",
    group: "ojt",
    date: "2026",
    summary: "First week and onboarding.",
  },
  {
    label: "OJT Story 02",
    to: "/ojt/ojt-story-02",
    group: "ojt",
    date: "2026",
    summary: "My first real task.",
  },
  {
    label: "OJT Story 03",
    to: "/ojt/ojt-story-03",
    group: "ojt",
    date: "2026",
    summary: "Teamwork and challenges.",
  },
  {
    label: "Final Reflection",
    to: "/ojt/final-reflection",
    group: "ojt",
    date: "2026",
    summary: "What changed and what's next.",
  },
];
