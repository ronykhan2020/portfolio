export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  imageSrc: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tool';
  experienceYears: number;
  proficiency: number; // 0-100%
  details: string[];
}

export interface WorkMilestone {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  skillsTested: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
