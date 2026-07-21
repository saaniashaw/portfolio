import { personal } from "./personal";
import type { Project } from "../types";
export const projects = [
  {
    title: "HRMS Dashboard",

    featured: true,

    description:
      "Enterprise HRMS application developed during my internship. Worked on employee onboarding modules, attendance management, reusable components, and REST API integration.",

    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
    ],

    github: personal.github,

    live: "",
  },

  {
    title: "Focus Music Timer",

    featured: true,

    description:
      "A productivity application featuring Pomodoro sessions, break timers, theme switching, music playback, progress tracking, and responsive design.",

    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
    ],

    github: personal.github,

    live: "",
  },

  {
    title: "Weather App",

    featured: false,

    description:
      "Responsive weather application that fetches real-time weather information using REST APIs with a clean user interface.",

    tech: [
      "JavaScript",
      "HTML",
      "CSS",
      "REST API",
    ],

    github: personal.github,

    live: "",
  },

  {
    title: "Student Management System",

    featured: false,

    description:
      "Desktop application developed in Java to manage student records, course information, and basic CRUD operations.",

    tech: [
      "Java",
      "MySQL",
    ],

    github: personal.github,

    live: "",
  },
];