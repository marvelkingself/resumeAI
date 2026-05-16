export type View = 'landing' | 'editor' | 'ingestion' | 'reviewer';

export interface ResumeData {
  personalDetails: {
    fullName: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
  };
  experience: {
    id: string;
    role: string;
    company: string;
    startDate: string;
    endDate: string;
    bullets: string[];
    isAtoOptimized: boolean;
  }[];
  education: {
    id: string;
    school: string;
    degree: string;
    date: string;
    gpa?: string;
  }[];
  skills: {
    languages: string[];
    frameworks: string[];
  };
}
