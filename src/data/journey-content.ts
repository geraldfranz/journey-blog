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
      "My first year in college marked the beginning of my journey as a Computer Science student. It was a new experience filled with excitement, curiosity, and the challenge of adjusting to a different learning environment.",
    sections: [
      {
        heading: "The Beginning",
        content: [
          "Starting college was both exciting and overwhelming as I entered a new environment and met different people. I was eager to learn about computers and programming, even though I had little experience with coding at the time.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "I started learning programming fundamentals, basic computer concepts, and the importance of logical thinking in solving problems. These lessons helped me understand the foundations of Computer Science and prepared me for more advanced topics.",
        ],
      },
      {
        heading: "Challenges",
        content: [
          "One of my biggest challenges was understanding programming logic and adapting to the demands of college subjects. Through practice, patience, and determination, I gradually became more confident in my ability to learn and solve problems.",
        ],
      },
      {
        heading: "Looking Back",
        content: [
          "My first year taught me that learning Computer Science takes time, effort, and curiosity. It became the foundation of my journey and motivated me to keep improving in the years ahead.",
        ],
      },
    ],
    photos: [],
  },

  "second-year": {
    title: "Growing Through New Challenges",
    introduction:
      "My second year in Computer Science introduced me to more challenging subjects and deeper programming concepts. It helped me strengthen my foundation while learning to approach problems with more patience and critical thinking.",
    sections: [
      {
        heading: "The Beginning",
        content: [
          "As I moved into my second year, I began exploring more advanced topics in programming and computer systems. The subjects became more demanding, encouraging me to become more independent in my learning.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "I gained more knowledge in programming, database concepts, and software development. These lessons helped me understand how different concepts work together when building applications and solving real-world problems.",
        ],
      },
      {
        heading: "Challenges",
        content: [
          "Keeping up with more complex lessons and activities was not always easy. I had to spend more time practicing, reviewing concepts, and learning from mistakes to improve my understanding.",
        ],
      },
      {
        heading: "Looking Back",
        content: [
          "My second year helped me become more familiar with the world of Computer Science and more confident in my abilities. It taught me that continuous practice and perseverance are important in becoming a better programmer.",
        ],
      },
    ],
    photos: [],
  },

  "third-year": {
    title: "Turning Knowledge Into Experience",
    introduction:
      "My third year in Computer Science became an opportunity to apply the knowledge I gained from previous years. I started exploring more practical concepts and experienced the challenges of developing projects and working with different technologies.",
    sections: [
      {
        heading: "The Beginning",
        content: [
          "Third year allowed me to move beyond basic programming exercises and focus more on developing applications. I began to appreciate how planning, designing, and writing code work together in software development.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "I gained experience with web development, software engineering, and more advanced programming concepts. These subjects helped me improve my technical skills and understand the process of creating functional applications.",
        ],
      },
      {
        heading: "Challenges",
        content: [
          "Developing projects became more challenging as requirements grew more complex and deadlines required better time management. I learned to solve problems through debugging, collaboration, and continuous improvement.",
        ],
      },
      {
        heading: "Looking Back",
        content: [
          "My third year helped me become more confident in applying what I learned and exploring new technologies. It also prepared me for the bigger responsibilities and experiences waiting in my final year.",
        ],
      },
    ],
    photos: [],
  },

  "fourth-year": {
    title: "The Final Chapter of College",
    introduction:
      "My fourth year marked an important chapter in my Computer Science journey as I moved closer to graduation and professional life. It became a time to apply my knowledge, take on greater responsibilities, and prepare for the challenges beyond college.",
    sections: [
      {
        heading: "The Beginning",
        content: [
          "As a fourth-year student, I began to appreciate how much I had learned and how far I had come since my first year. With major academic requirements and new responsibilities, I focused on making the most of my remaining time in college.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "I continued strengthening my technical skills through major projects, system development, and the application of concepts from previous years. These experiences helped me better understand the importance of planning, teamwork, and building solutions that address real needs.",
        ],
      },
      {
        heading: "Challenges",
        content: [
          "Balancing academic requirements, project deadlines, and preparation for professional life was challenging. These experiences pushed me to become more responsible, adaptable, and determined to finish what I started.",
        ],
      },
      {
        heading: "Looking Back",
        content: [
          "My fourth year reminded me that college is not just about learning technical skills, but also about personal growth and perseverance. As I prepare for the next chapter, I carry with me the lessons, experiences, and memories that shaped my journey as a Computer Science student.",
        ],
      },
    ],
    photos: [],
  },
};
