import type { JourneyContent } from "@/data/journey-content";

export const ojtContent: Record<string, JourneyContent> = {
  "ojt-story-01": {
    title: "My First Steps Into the Professional World",
    introduction:
      "My OJT journey gave me the opportunity to experience real software development and contribute to an existing business application. I started working on employee management features that helped me understand how frontend interfaces, backend APIs, and data validation work together.",
    sections: [
      {
        heading: "The Beginning",
        content: [
          "Starting my internship was an exciting opportunity to apply what I had learned in college to an actual development environment. I began familiarizing myself with the company's codebase, development workflow, and the requirements of the tasks assigned to me.",
        ],
      },
      {
        heading: "The Workplace",
        content: [
          "Working in a professional development environment introduced me to an existing system with established coding patterns and implementation standards. I learned the importance of understanding the codebase before making changes and following the team's development practices.",
        ],
      },
      {
        heading: "My First Tasks",
        content: [
          "My initial development tasks involved Employee Import UI and API, Download Employee Template UI and API, and Employee Import Validation Results. I also worked on improving birth date import error messages to provide clearer feedback when users encountered invalid data.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "These tasks helped me understand how frontend forms, API requests, and backend validation work together in an actual application. I also learned how to work with existing code and improve features while maintaining their expected behavior.",
        ],
      },
    ],
    photos: [],
  },

  "ojt-story-02": {
    title: "My First Real Development Tasks",
    introduction:
      "As my internship progressed, I began handling more complex features involving payroll, attendance, and employee scheduling. These tasks helped me understand how business requirements are translated into functional software features.",
    sections: [
      {
        heading: "Getting Started",
        content: [
          "I started working on features that supported different employee and payroll workflows, including Payroll Periods UI and API, Pay-run UI, and Attendance Logs Improvements. These tasks gave me a better understanding of how different modules in a business application work together.",
        ],
      },
      {
        heading: "Tools and Technologies",
        content: [
          "Throughout these tasks, I worked with frontend components, API integrations, and existing application structures to implement the required functionality. I became more familiar with tracing data flow, handling requests, and following established development patterns.",
        ],
      },
      {
        heading: "Challenges",
        content: [
          "Working on payroll and attendance features required me to understand the expected behavior and consider different scenarios. I also encountered challenges involving validation, search functionality, and ensuring that changes followed the existing system's requirements.",
        ],
      },
      {
        heading: "What I Learned",
        content: [
          "I worked on generating Daily Time Records, Shift Assignment Validation, and Shift Assignment Search, which helped me improve my understanding of business logic and data handling. These experiences taught me to pay closer attention to requirements and consider how each feature affects the overall user workflow.",
        ],
      },
    ],
    photos: [],
  },

  "ojt-story-03": {
    title: "Growing Through Teamwork and Challenges",
    introduction:
      "As I gained more experience during my OJT, I worked on features involving notifications, approval assignments, and account security. These tasks expanded my development experience and helped me become more confident in handling different types of requirements.",
    sections: [
      {
        heading: "Working With the Team",
        content: [
          "Working on an existing application taught me the importance of following established coding conventions and collaborating within a development workflow. I learned to understand requirements, review existing implementations, and make changes that fit the team's approach.",
        ],
      },
      {
        heading: "Responsibilities",
        content: [
          "My tasks included Notifications Development, MVP Notification UI and API, and Approvers Assignment UI and API. I also worked on Accept Invite UI and features related to the Forgot and Reset Password process, including its three-step flow, toast messages, password visibility icons, and password requirements.",
        ],
      },
      {
        heading: "Challenges and Solutions",
        content: [
          "Implementing these features required careful attention to user interactions, validation, and the expected behavior of each workflow. I learned to break down requirements into smaller tasks, investigate problems, and make changes while considering the impact on other parts of the application.",
        ],
      },
      {
        heading: "Personal Growth",
        content: [
          "These experiences helped me become more comfortable working with different application features and development requirements. I gained confidence in solving problems, understanding existing code, and contributing to a real software project.",
        ],
      },
    ],
    photos: [],
  },

  "final-reflection": {
    title: "Looking Back on My OJT Journey",
    introduction:
      "My OJT became one of the most valuable experiences in my Computer Science journey because it allowed me to apply my knowledge in a real development environment. Through the different tasks I handled, I gained technical experience, developed better problem-solving habits, and learned more about professional software development.",
    sections: [
      {
        heading: "My Overall Experience",
        content: [
          "Throughout my internship, I worked on different features involving employee management, payroll, attendance, notifications, approval assignments, and account security. Each task gave me a better understanding of how a real business application is developed, maintained, and improved.",
        ],
      },
      {
        heading: "Skills and Knowledge Gained",
        content: [
          "I improved my skills in frontend development, API integration, validation, debugging, and working with an existing codebase. I also learned the importance of following coding conventions, understanding requirements, and keeping implementations consistent with the project's architecture.",
        ],
      },
      {
        heading: "Lessons and Challenges",
        content: [
          "Working on actual development tasks taught me that software development requires patience, attention to detail, and continuous learning. I experienced the importance of understanding a problem before implementing a solution and making sure that changes work correctly within the existing system.",
        ],
      },
      {
        heading: "Moving Forward",
        content: [
          "My OJT helped bridge the gap between academic learning and professional experience by giving me the opportunity to contribute to a real project. As I move forward in my career, I will carry the lessons, technical skills, and experiences I gained throughout my internship as motivation to continue growing as a developer.",
        ],
      },
    ],
    photos: [],
  },
};
