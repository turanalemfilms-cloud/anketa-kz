export interface PersonalInfo {
  firstName: string;
  lastName: string;
  patronymic?: string;
  iin?: string;
  phone: string;
  email?: string;
  city: string;
  photoUrl?: string;
  birthDate?: string;
  gender?: "male" | "female";
  desiredPosition?: string;
  desiredSalary?: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear?: number;
  current: boolean;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  city?: string;
}

export interface LanguageEntry {
  language: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "native";
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Project {
  id: string;
  title: string;
  url?: string;
  date: string;
  description: string;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: string[];
  languages: LanguageEntry[];
  aboutMe?: string;
  atsOptimized: boolean;
  certifications: Certification[];
  projects: Project[];
  awards: Award[];
  volunteering: Experience[];
  references: string[];
  hobbies: string[];
  enabledSections: string[];
}

export type CreationMethod = "MANUAL" | "AI_BRIEF";
export type ResumeStatus = "DRAFT" | "COMPLETE" | "ARCHIVED";
export type ExportFormat = "PDF" | "DOCX";

export interface FormStep {
  id: string;
  titleKey: string;
  descriptionKey: string;
  component: string;
  required: boolean;
}

export type Locale = "kk" | "ru" | "en";
