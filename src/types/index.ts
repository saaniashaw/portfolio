export type NavigationItem = {
  label: string;
  to: string;
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type Experience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  featured?: boolean;
};

export type Highlight = {
  title: string;
  value: string;
  emoji: string;
};

export type ContactCard = {
  title: string;
  value: string;
  link: string;
};

export type Publication = {
  title: string;
  publisher: string;
  year: string;
  description: string;
};

export type Education = {
  degree: string;
  branch: string;
  college: string;
  university: string;
  duration: string;
  location: string;
};