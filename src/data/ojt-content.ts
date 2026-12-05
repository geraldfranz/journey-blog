import type { JourneyContent } from "@/data/journey-content";

export const ojtContent: Record<string, JourneyContent> = {
  "ojt-story-01": {
    title: "My First Steps Into the Professional World",
    introduction:
      "An introduction to my internship experience, the company, and my first days as an intern.",
    sections: [
      {
        heading: "The Beginning",
        content: ["Write about how your internship journey started."],
      },
      {
        heading: "The Workplace",
        content: [
          "Write about the company, workplace, and onboarding experience.",
        ],
      },
      {
        heading: "My First Tasks",
        content: ["Write about your first responsibilities and activities."],
      },
      {
        heading: "What I Learned",
        content: ["Write about your first lessons and experiences."],
      },
    ],
    photos: [],
  },

  "ojt-story-02": {
    title: "My First Real Tasks",
    introduction:
      "A closer look at the tasks, responsibilities, and technical experiences I encountered during my internship.",
    sections: [
      {
        heading: "Getting Started",
        content: ["Write about the tasks assigned to you."],
      },
      {
        heading: "Tools and Technologies",
        content: ["Write about the tools and technologies you used."],
      },
      {
        heading: "Challenges",
        content: [
          "Write about the problems you encountered and how you handled them.",
        ],
      },
      {
        heading: "What I Learned",
        content: ["Write about the skills and knowledge you gained."],
      },
    ],
    photos: [],
  },

  "ojt-story-03": {
    title: "Growing Through Teamwork and Challenges",
    introduction:
      "Reflections on collaboration, responsibilities, and personal growth throughout my internship.",
    sections: [
      {
        heading: "Working With the Team",
        content: ["Write about your experience working with your teammates."],
      },
      {
        heading: "Responsibilities",
        content: ["Write about the tasks and contributions you handled."],
      },
      {
        heading: "Challenges and Solutions",
        content: [
          "Write about difficult situations and how you overcame them.",
        ],
      },
      {
        heading: "Personal Growth",
        content: ["Write about how the experience helped you improve."],
      },
    ],
    photos: [],
  },

  "final-reflection": {
    title: "Looking Back on My OJT Journey",
    introduction:
      "A reflection on my overall internship experience, the lessons I gained, and how it prepared me for the professional world.",
    sections: [
      {
        heading: "My Overall Experience",
        content: ["Reflect on your internship from beginning to end."],
      },
      {
        heading: "Skills and Knowledge Gained",
        content: [
          "Write about the technical and professional skills you developed.",
        ],
      },
      {
        heading: "Lessons and Challenges",
        content: ["Reflect on the most meaningful challenges and lessons."],
      },
      {
        heading: "Moving Forward",
        content: [
          "Write about how this experience prepares you for your future career.",
        ],
      },
    ],
    photos: [],
  },
};
