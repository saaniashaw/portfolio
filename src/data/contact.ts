import { personal } from "./personal";
export const contact = {
  title: "Let's Connect",

  subtitle:
    "I'm currently looking for Full-Time Software Engineer opportunities. Feel free to reach out if you'd like to discuss a role, collaborate on a project, or just connect.",

  cards: [
    {
      title: "Email",
      value: personal.email,
      link: `mailto:${personal.email}`,
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      link: personal.linkedin,
    },
    {
      title: "GitHub",
      value: "View my repositories",
      link: personal.github,
    },
    {
      title: "LeetCode",
      value: "Coding Practice",
      link: personal.leetcode,
    },
    {
      title: "HackerRank",
      value: "Programming Profile",
      link: personal.hackerrank,
    },
  ];
};