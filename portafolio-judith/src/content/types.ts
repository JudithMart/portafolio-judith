// Los campos terminados en Es son la versión en español (ver localize.ts).
export interface Course {
  title: string;
  titleEs?: string | null;
  image?: string;
  pdf?: string;
}

export interface Project {
  title: string;
  titleEs?: string | null;
  image?: string;
  demo?: string;
  github?: string;
  doc?: string;
  description?: string;
  descriptionEs?: string | null;
  technologies: string[];
}

export interface ToolItem {
  name: string;
  level: string;
  projects: string[];
  projectsEs?: string[] | null;
}

export interface ProfileContent {
  greeting: string;
  greetingEs?: string | null;
  headline: string;
  headlineEs?: string | null;
  aboutTitle: string;
  aboutTitleEs?: string | null;
  about: string[];
  aboutEs?: string[] | null;
}

export interface ExperienceItem {
  company: string;
  companyEs?: string | null;
  role: string;
  roleEs?: string | null;
  date: string;
  dateEs?: string | null;
  description: string[];
  descriptionEs?: string[] | null;
  link?: string;
  doc?: string;
}

export interface ResumeProject {
  title: string;
  titleEs?: string | null;
  date: string;
  dateEs?: string | null;
  description: string;
  descriptionEs?: string | null;
  technologies: string;
  technologiesEs?: string | null;
  link?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  degreeEs?: string | null;
  detail?: string;
  detailEs?: string | null;
  dates?: string;
  datesEs?: string | null;
}

export interface AchievementItem {
  year: string;
  text: string;
  textEs?: string | null;
}

export interface SkillGroup {
  title: string;
  titleEs?: string | null;
  skills: string;
  skillsEs?: string | null;
}

export interface ResumeContent {
  name: string;
  headline: string;
  headlineEs?: string | null;
  location?: string;
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  // Un CV por idioma, para ofrecer los dos en cualquier idioma del sitio.
  pdfs: { en?: string | null; es?: string | null };
  summary: string[];
  summaryEs?: string[] | null;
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
