import type { SiteComment } from "@/features/engagement/hooks/useEngagement";

const daysAgo = (days: number, hours = 0) =>
  new Date(Date.now() - (days * 24 + hours) * 60 * 60 * 1000).toISOString();

export const USE_SAMPLE_COMMENTS = false;

export const sampleComments = [
  {
    id: "1",
    name: "Maria Santos",
    comment:
      "Love the design! The halftone portrait is so clean. Great job on the whole journey blog.",
    created_at: daysAgo(0, 2),
  },
  {
    id: "2",
    name: "Kyle",
    comment: "Solid.",
    created_at: daysAgo(0, 9),
  },
  {
    id: "3",
    name: "Prof. Alexander Dela Cruz",
    comment:
      "Impressive work, Franz.\n\nThe structure of your posts is clear and your reflections feel honest. Keep building and keep writing.",
    created_at: daysAgo(1),
  },
  {
    id: "4",
    name: "Jenny Rose",
    comment: "Congrats on finishing your OJT! 🎉🔥",
    created_at: daysAgo(2),
  },
  {
    id: "5",
    name: "Carlo Mendoza",
    comment:
      "I'm a classmate from first year and reading your First Year post brought back so many memories. The off-by-one bug story is painfully relatable, I lost a whole weekend to the exact same thing. Honestly the best part of this site is how personal it is. It doesn't read like a template, it reads like you. Looking forward to seeing what you build next after graduation, and good luck on the capstone defense!",
    created_at: daysAgo(4),
  },
  {
    id: "6",
    name: "Ana",
    comment: "The sidebar and the dark mode ripple are so smooth.",
    created_at: daysAgo(6),
  },
  {
    id: "7",
    name: "Christopher Jonathan Villanueva-Reyes",
    comment: "Very clean UI. Which fonts are you using? Geist?",
    created_at: daysAgo(9),
  },
  {
    id: "8",
    name: "Dan",
    comment: "Nice site 👍",
    created_at: daysAgo(15),
  },
] as unknown as SiteComment[];

export const sampleStats = { views: 34, likes: 45 };
