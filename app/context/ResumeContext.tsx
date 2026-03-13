'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { ResumeData } from '../types/resume';

// your initial state (keep whatever you already have)
const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: '', email: '', phone: '', location: '',
    linkedin: '', github: '', summary: '', title: '',
  },
  experience: [],
  education: [],
  skills: [],
  languages: [],
  certificates: [],
  selectedTemplate: 'classic',
};

interface ResumeContextType {
  resumeData: ResumeData;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateExperience: (experience: ResumeData['experience']) => void;
  updateEducation: (education: ResumeData['education']) => void;
  updateSkills: (skills: ResumeData['skills']) => void;
  updateLanguages: (languages: ResumeData['languages']) => void;
  updateCertificates: (certificates: ResumeData['certificates']) => void;
  updateTemplate: (template: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const STORAGE_KEY = 'cvgenerator_resume_data';

export function ResumeProvider({ children }: { children: ReactNode }) {

  // ✅ Load from localStorage on first render
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    if (typeof window === 'undefined') return initialResumeData;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialResumeData;
    } catch {
      return initialResumeData;
    }
  });

  // ✅ Save to localStorage whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch {
      // storage full or unavailable
    }
  }, [resumeData]);

  const updatePersonalInfo = (info: Partial<ResumeData['personalInfo']>) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }));
  };

  const updateExperience = (experience: ResumeData['experience']) => {
    setResumeData((prev) => ({ ...prev, experience }));
  };

  const updateEducation = (education: ResumeData['education']) => {
    setResumeData((prev) => ({ ...prev, education }));
  };

  const updateSkills = (skills: ResumeData['skills']) => {
    setResumeData((prev) => ({ ...prev, skills }));
  };

  const updateLanguages = (languages: ResumeData['languages']) => {
    setResumeData((prev) => ({ ...prev, languages }));
  };

  const updateCertificates = (certificates: ResumeData['certificates']) => {
    setResumeData((prev) => ({ ...prev, certificates }));
  };

  const updateTemplate = (selectedTemplate: string) => {
    setResumeData((prev) => ({ ...prev, selectedTemplate }));
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      updatePersonalInfo,
      updateExperience,
      updateEducation,
      updateSkills,
      updateLanguages,
      updateCertificates,
      updateTemplate,
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) throw new Error('useResume must be used within ResumeProvider');
  return context;
}