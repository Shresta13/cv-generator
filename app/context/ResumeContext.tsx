'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type {
  ResumeData,
  PersonalInfo,
  Education,
  Experience,
  Skill,
  Language,
  Certificate,
} from '../types/resume';

interface ResumeContextType {
  resumeData: ResumeData;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateEducation: (education: Education[]) => void;
  updateExperience: (experience: Experience[]) => void;
  updateSkills: (skills: Skill[]) => void;
  updateLanguages: (languages: Language[]) => void;
  updateCertificates: (certificates: Certificate[]) => void;
  updateTemplate: (template: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      summary: '',
    },
    education: [],
    experience: [],
    skills: [],
    languages: [],
    certificates: [],
    selectedTemplate: 'classic',
  });

  // ✅ Partial update (better)
  const updatePersonalInfo = (info: Partial<PersonalInfo>) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        ...info,
      },
    }));
  };

  const updateEducation = (education: Education[]) => {
    setResumeData((prev) => ({ ...prev, education }));
  };

  const updateExperience = (experience: Experience[]) => {
    setResumeData((prev) => ({ ...prev, experience }));
  };

  const updateSkills = (skills: Skill[]) => {
    setResumeData((prev) => ({ ...prev, skills }));
  };

 const updateLanguages = (languages: Language[]) => {
    setResumeData((prev) => ({ ...prev, languages }));
  };
  
  const updateCertificates = (certificates: Certificate[]) => {
    setResumeData((prev) => ({ ...prev, certificates }));
  };

 

  const updateTemplate = (template: string) => {
    setResumeData((prev) => ({ ...prev, selectedTemplate: template }));
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        updatePersonalInfo,
        updateEducation,
        updateExperience,
        updateSkills,
        updateLanguages,
        updateCertificates,
        updateTemplate,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}