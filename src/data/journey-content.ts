export interface JourneySection {
  heading: string;
  content: string[];
}

export interface JourneyPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface JourneyContent {
  title: string;
  introduction: string;
  sections: JourneySection[];
  photos: JourneyPhoto[];
}

export const journeyContent: Record<string, JourneyContent> = {
  "first-year": {
    title: "My First Steps in Computer Science",
    introduction:
      "A look back at my first year, the experiences that shaped me, and the beginning of my journey as a Computer Science student.",
    sections: [
      {
        heading: "The Beginning",
        content: [
          "Write about how your college journey started, why you chose Computer Science, and what you expected from your first year.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "Write about the subjects, programming concepts, activities, and projects that introduced you to the world of computing.",
        ],
      },
      {
        heading: "Challenges",
        content: [
          "Write about the difficulties you encountered, what challenged you the most, and how you handled those experiences.",
        ],
      },
      {
        heading: "Looking Back",
        content: [
          "Write about the lessons you learned, how you changed, and how your first year prepared you for the next stage.",
        ],
      },
    ],
    photos: [],
  },

  "second-year": {
    title: "Growing Through New Challenges",
    introduction:
      "A year of deeper learning, new experiences, and growing confidence in Computer Science.",
    sections: [
      {
        heading: "The Beginning",
        content: ["Add your second-year story here."],
      },
      {
        heading: "What I Learned",
        content: ["Add your subjects and projects here."],
      },
      { heading: "Challenges", content: ["Add your challenges here."] },
      { heading: "Looking Back", content: ["Add your reflections here."] },
    ],
    photos: [],
  },

  "third-year": {
    title: "Turning Knowledge Into Experience",
    introduction:
      "A year of applying what I learned, taking on bigger projects, and preparing for what comes next.",
    sections: [
      {
        heading: "The Beginning",
        content: ["Add your third-year story here."],
      },
      {
        heading: "What I Learned",
        content: ["Add your subjects and projects here."],
      },
      { heading: "Challenges", content: ["Add your challenges here."] },
      { heading: "Looking Back", content: ["Add your reflections here."] },
    ],
    photos: [],
  },

  "fourth-year": {
    title: "The Final Chapter of College",
    introduction:
      "My final academic year, bringing together the knowledge, experiences, and lessons from my Computer Science journey.",
    sections: [
      {
        heading: "The Beginning",
        content: ["Add your fourth-year story here."],
      },
      {
        heading: "What I Learned",
        content: ["Add your subjects and projects here."],
      },
      { heading: "Challenges", content: ["Add your challenges here."] },
      { heading: "Looking Back", content: ["Add your reflections here."] },
    ],
    photos: [],
  },
};
