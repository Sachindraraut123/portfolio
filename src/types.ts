export type ThemeMode = 'dark' | 'light';

export type ProjectCategory = 'All' | 'Full Stack' | 'PHP & SQL' | 'Python & Java' | 'Frontend & UI';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  problemSolved: string;
  keyFeatures: string[];
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frontend & UI' | 'Backend & DB' | 'Tools & Methods';
  icon: string;
  proficiency: number;
  description: string;
  highlights: string[];
  color: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  facebook: string;
  instagram: string;
  twitter: string;
}

export interface UserProfile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  photoUrl: string;
  socials: SocialLinks;
  stats: {
    label: string;
    value: string;
    icon: string;
  }[];
}
