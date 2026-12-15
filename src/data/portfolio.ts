import content from "../../content/portfolio.json";

/**
 * All portfolio content is stored in content/portfolio.json so it can be
 * edited from the /admin page. This module exposes it with types and
 * resolves asset paths against the deployment base path.
 */

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const PROJECT_CATEGORIES = [
  "Campaigns & Growth",
  "AI & Content",
  "Design & Strategy",
] as const;

export type ProjectCategory = "All" | (typeof PROJECT_CATEGORIES)[number];

export interface PersonalInfo {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  badge: string;
  portraitCaption: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
  linkedinUrl: string;
  linkedinHandle: string;
  instagramUrl: string;
  instagramHandle: string;
  cvUrl: string;
  portraitUrl: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  context: string;
}

export interface AboutContent {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  pillars: { title: string; description: string }[];
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  highlights: string[];
  metrics?: string[];
  tools: string[];
  image: string;
  gallery?: { src: string; caption: string }[];
  links?: { label: string; url: string }[];
}

export interface StrategyDocument {
  title: string;
  description: string;
  url: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Work" | "Academic" | "Organization";
  bullets: string[];
}

export interface CommunityServiceItem {
  title: string;
  location: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  focus: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
  description: string;
  certificateImage?: string;
  externalUrl?: string;
}

export interface PortfolioContent {
  personalInfo: PersonalInfo;
  heroMetrics: HeroMetric[];
  about: AboutContent;
  skillGroups: SkillGroup[];
  certifications: Certification[];
  projects: ProjectItem[];
  strategyDocuments: StrategyDocument[];
  workExperience: ExperienceItem[];
  organizationExperience: ExperienceItem[];
  communityService: CommunityServiceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  /** Indonesian text keyed by the English source string. */
  translations: Record<string, string>;
}

export const RAW_CONTENT = content as PortfolioContent;

/** Site-relative asset paths ("/images/…") need the deployment base path. */
export function assetUrl(path: string): string {
  return path.startsWith("/") ? BASE_PATH + path : path;
}

export const PERSONAL_INFO: PersonalInfo = {
  ...RAW_CONTENT.personalInfo,
  cvUrl: assetUrl(RAW_CONTENT.personalInfo.cvUrl),
  portraitUrl: assetUrl(RAW_CONTENT.personalInfo.portraitUrl),
};

export const HERO_METRICS = RAW_CONTENT.heroMetrics;
export const ABOUT_CONTENT = RAW_CONTENT.about;
export const SKILL_GROUPS = RAW_CONTENT.skillGroups;
export const CERTIFICATIONS = RAW_CONTENT.certifications;

export const FEATURED_PROJECTS: ProjectItem[] = RAW_CONTENT.projects.map(
  (project) => ({
    ...project,
    image: assetUrl(project.image),
    gallery: project.gallery?.map((visual) => ({
      ...visual,
      src: assetUrl(visual.src),
    })),
  }),
);

export const STRATEGY_DOCUMENTS = RAW_CONTENT.strategyDocuments;
export const WORK_EXPERIENCE = RAW_CONTENT.workExperience;
export const ORGANIZATION_EXPERIENCE = RAW_CONTENT.organizationExperience;
export const COMMUNITY_SERVICE = RAW_CONTENT.communityService;
export const EDUCATION = RAW_CONTENT.education;

export const ACHIEVEMENTS: AchievementItem[] = RAW_CONTENT.achievements.map(
  (item) => ({
    ...item,
    certificateImage: item.certificateImage
      ? assetUrl(item.certificateImage)
      : undefined,
  }),
);

export const CONTENT_TRANSLATIONS = RAW_CONTENT.translations;
