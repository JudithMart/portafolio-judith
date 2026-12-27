export interface Course {
  title: string;
  image?: string;
  pdf?: string;
}

export interface Project {
  title: string;
  image?: string;
  demo?: string;
  github?: string;
  doc?: string;
  description?: string;
  technologies: string[];
}

export interface ToolItem {
  name: string;
  level: string;
  projects: string[];
}

export interface ProfileContent {
  greeting: string;
  headline: string;
  aboutTitle: string;
  about: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  description: string[];
  link?: string;
  doc?: string;
}

export interface ResumeProject {
  title: string;
  date: string;
  description: string;
  technologies: string;
  link?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  detail?: string;
  dates?: string;
}

export interface AchievementItem {
  year: string;
  text: string;
}

export interface SkillGroup {
  title: string;
  skills: string;
}

export interface ResumeContent {
  name: string;
  headline: string;
  location?: string;
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  pdf?: string;
  summary: string[];
  experience: ExperienceItem[];
  projects: ResumeProject[];
  education: EducationItem[];
  achievements: AchievementItem[];
  skills: SkillGroup[];
}

export interface SiteContent {
  profile: ProfileContent;
  resume: ResumeContent;
  courses: Course[];
  projects: Project[];
  tools: ToolItem[];
}
