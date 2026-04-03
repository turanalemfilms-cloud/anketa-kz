import { create } from "zustand";
import type {
  ResumeData,
  PersonalInfo,
  Education,
  Experience,
  LanguageEntry,
  Certification,
  Project,
  Award,
} from "@/types/resume";

interface ResumeStore {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: string[];
  languages: LanguageEntry[];
  aboutMe: string;
  atsOptimized: boolean;
  certifications: Certification[];
  projects: Project[];
  awards: Award[];
  volunteering: Experience[];
  references: string[];
  hobbies: string[];
  enabledSections: string[];

  setPersonalInfo: (info: Partial<PersonalInfo>) => void;
  setEducation: (education: Education[]) => void;
  addEducation: (entry: Education) => void;
  removeEducation: (id: string) => void;
  setExperience: (experience: Experience[]) => void;
  addExperience: (entry: Experience) => void;
  removeExperience: (id: string) => void;
  setSkills: (skills: string[]) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  setLanguages: (languages: LanguageEntry[]) => void;
  addLanguage: (entry: LanguageEntry) => void;
  removeLanguage: (index: number) => void;
  setAboutMe: (text: string) => void;
  setAtsOptimized: (value: boolean) => void;
  setCertifications: (v: Certification[]) => void;
  addCertification: (v: Certification) => void;
  removeCertification: (id: string) => void;
  setProjects: (v: Project[]) => void;
  addProject: (v: Project) => void;
  removeProject: (id: string) => void;
  setAwards: (v: Award[]) => void;
  addAward: (v: Award) => void;
  removeAward: (id: string) => void;
  setVolunteering: (v: Experience[]) => void;
  addVolunteering: (v: Experience) => void;
  removeVolunteering: (id: string) => void;
  setReferences: (v: string[]) => void;
  setHobbies: (v: string[]) => void;
  toggleSection: (section: string) => void;
  loadFromData: (data: Partial<ResumeData>) => void;
  getResumeData: () => ResumeData;
  reset: () => void;
}

const initialPersonalInfo: PersonalInfo = {
  firstName: "",
  lastName: "",
  phone: "",
  city: "",
};

export const useResumeStore = create<ResumeStore>((set, get) => ({
  personalInfo: initialPersonalInfo,
  education: [],
  experience: [],
  skills: [],
  languages: [],
  aboutMe: "",
  atsOptimized: false,
  certifications: [],
  projects: [],
  awards: [],
  volunteering: [],
  references: [],
  hobbies: [],
  enabledSections: [],

  setPersonalInfo: (info) =>
    set((state) => ({ personalInfo: { ...state.personalInfo, ...info } })),

  setEducation: (education) => set({ education }),
  addEducation: (entry) =>
    set((state) => ({ education: [...state.education, entry] })),
  removeEducation: (id) =>
    set((state) => ({ education: state.education.filter((e) => e.id !== id) })),

  setExperience: (experience) => set({ experience }),
  addExperience: (entry) =>
    set((state) => ({ experience: [...state.experience, entry] })),
  removeExperience: (id) =>
    set((state) => ({ experience: state.experience.filter((e) => e.id !== id) })),

  setSkills: (skills) => set({ skills }),
  addSkill: (skill) =>
    set((state) => ({
      skills: state.skills.includes(skill) ? state.skills : [...state.skills, skill],
    })),
  removeSkill: (skill) =>
    set((state) => ({ skills: state.skills.filter((s) => s !== skill) })),

  setLanguages: (languages) => set({ languages }),
  addLanguage: (entry) =>
    set((state) => ({ languages: [...state.languages, entry] })),
  removeLanguage: (index) =>
    set((state) => ({ languages: state.languages.filter((_, i) => i !== index) })),

  setAboutMe: (aboutMe) => set({ aboutMe }),
  setAtsOptimized: (atsOptimized) => set({ atsOptimized }),

  setCertifications: (certifications) => set({ certifications }),
  addCertification: (v) =>
    set((state) => ({ certifications: [...state.certifications, v] })),
  removeCertification: (id) =>
    set((state) => ({ certifications: state.certifications.filter((c) => c.id !== id) })),

  setProjects: (projects) => set({ projects }),
  addProject: (v) =>
    set((state) => ({ projects: [...state.projects, v] })),
  removeProject: (id) =>
    set((state) => ({ projects: state.projects.filter((p) => p.id !== id) })),

  setAwards: (awards) => set({ awards }),
  addAward: (v) =>
    set((state) => ({ awards: [...state.awards, v] })),
  removeAward: (id) =>
    set((state) => ({ awards: state.awards.filter((a) => a.id !== id) })),

  setVolunteering: (volunteering) => set({ volunteering }),
  addVolunteering: (v) =>
    set((state) => ({ volunteering: [...state.volunteering, v] })),
  removeVolunteering: (id) =>
    set((state) => ({ volunteering: state.volunteering.filter((v) => v.id !== id) })),

  setReferences: (references) => set({ references }),
  setHobbies: (hobbies) => set({ hobbies }),

  toggleSection: (section) =>
    set((state) => ({
      enabledSections: state.enabledSections.includes(section)
        ? state.enabledSections.filter((s) => s !== section)
        : [...state.enabledSections, section],
    })),

  loadFromData: (data) =>
    set({
      personalInfo: data.personalInfo || initialPersonalInfo,
      education: data.education || [],
      experience: data.experience || [],
      skills: data.skills || [],
      languages: data.languages || [],
      aboutMe: data.aboutMe || "",
      atsOptimized: data.atsOptimized || false,
      certifications: data.certifications || [],
      projects: data.projects || [],
      awards: data.awards || [],
      volunteering: data.volunteering || [],
      references: data.references || [],
      hobbies: data.hobbies || [],
      enabledSections: data.enabledSections || [],
    }),

  getResumeData: () => {
    const s = get();
    return {
      personalInfo: s.personalInfo,
      education: s.education,
      experience: s.experience,
      skills: s.skills,
      languages: s.languages,
      aboutMe: s.aboutMe,
      atsOptimized: s.atsOptimized,
      certifications: s.certifications,
      projects: s.projects,
      awards: s.awards,
      volunteering: s.volunteering,
      references: s.references,
      hobbies: s.hobbies,
      enabledSections: s.enabledSections,
    };
  },

  reset: () =>
    set({
      personalInfo: initialPersonalInfo,
      education: [],
      experience: [],
      skills: [],
      languages: [],
      aboutMe: "",
      atsOptimized: false,
      certifications: [],
      projects: [],
      awards: [],
      volunteering: [],
      references: [],
      hobbies: [],
      enabledSections: [],
    }),
}));
