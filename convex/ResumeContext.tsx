// app/context/ResumeContext.tsx
'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from './_generated/api';
import type {
  ResumeData,
  PersonalInfo,
  Education,
  Experience,
  Skill,
  Language,
  Certificate,
} from '../app/types/resume';

// ── Stable userId per browser ─────────────────────────────────────────────────
function getOrCreateUserId(): string {
  const existing = localStorage.getItem('resume_user_id');
  if (existing) return existing;
  const id = crypto.randomUUID();
  localStorage.setItem('resume_user_id', id);
  return id;
}

// ── Defaults ──────────────────────────────────────────────────────────────────
const DEFAULT_PERSONAL_INFO: PersonalInfo = {
  fullName: '', email: '', phone: '', location: '',
  linkedin: '', github: '', summary: '', title: '',
};

const DEFAULT_RESUME: ResumeData = {
  personalInfo: DEFAULT_PERSONAL_INFO,
  education: [], experience: [], skills: [],
  languages: [], certificates: [],
  selectedTemplate: 'classic',
};

// ── Context type ──────────────────────────────────────────────────────────────
interface ResumeContextType {
  resumeData:          ResumeData;
  hasSavedData:        boolean;
  lastSaved:           Date | null;
  isSyncing:           boolean;
  updatePersonalInfo:  (info: Partial<PersonalInfo>) => void;
  updateEducation:     (education: Education[]) => void;
  updateExperience:    (experience: Experience[]) => void;
  updateSkills:        (skills: Skill[]) => void;
  updateLanguages:     (languages: Language[]) => void;
  updateCertificates:  (certificates: Certificate[]) => void;
  updateTemplate:      (template: string) => void;
  clearResume:         () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);
ResumeContext.displayName = 'ResumeContext';

// ── Provider ──────────────────────────────────────────────────────────────────
export function ResumeProvider({ children }: { children: ReactNode }) {
  const userId            = useRef(getOrCreateUserId()).current;
  const isInitialised     = useRef(false);

  // Convex
  const savedResume       = useQuery(api.resume.getResume, { userId });
  const saveResumeMutation   = useMutation(api.resume.saveResume);
  const deleteResumeMutation = useMutation(api.resume.deleteResume);

  // Local state
  const [resumeData, setResumeData] = useState<ResumeData>(DEFAULT_RESUME);
  const [lastSaved,  setLastSaved]  = useState<Date | null>(null);
  const [isSyncing,  setIsSyncing]  = useState(false);
  const hasSavedData = useRef(false).current;

  // ── Hydrate from Convex once on first load ──────────────────────────────
  useEffect(() => {
    if (savedResume === undefined) return; // still loading
    if (isInitialised.current) return;     // already done once
    isInitialised.current = true;

    if (!savedResume) return; // no data → keep defaults

    setResumeData({
      personalInfo: {
        fullName:  savedResume.fullName,
        email:     savedResume.email,
        phone:     savedResume.phone,
        location:  savedResume.location,
        linkedin:  savedResume.linkedin,
        github:    savedResume.github,
        summary:   savedResume.summary,
        title:     savedResume.jobTitle ?? '',
      },
      education:        JSON.parse(savedResume.education),
      experience:       JSON.parse(savedResume.experience),
      skills:           JSON.parse(savedResume.skills),
      languages:        JSON.parse(savedResume.languages),
      certificates:     JSON.parse(savedResume.certificates),
      selectedTemplate: savedResume.selectedTemplate,
    });
  }, [savedResume]);

  // ── Auto-save to Convex (1s debounce) ───────────────────────────────────
  useEffect(() => {
    if (!isInitialised.current) return;

    const timer = setTimeout(async () => {
      setIsSyncing(true);
      const p = resumeData.personalInfo;
      try {
        await saveResumeMutation({
          userId,
          fullName:         p.fullName,
          email:            p.email,
          phone:            p.phone,
          location:         p.location,
          linkedin:         p.linkedin,
          github:           p.github,
          summary:          p.summary,
          jobTitle:         p.title,
          education:        JSON.stringify(resumeData.education),
          experience:       JSON.stringify(resumeData.experience),
          skills:           JSON.stringify(resumeData.skills),
          languages:        JSON.stringify(resumeData.languages),
          certificates:     JSON.stringify(resumeData.certificates),
          selectedTemplate: resumeData.selectedTemplate,
        });
        setLastSaved(new Date());
      } catch (err) {
        console.error('[ResumeContext] Convex save failed:', err);
      } finally {
        setIsSyncing(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [resumeData, userId, saveResumeMutation]);

  // ── Updaters ────────────────────────────────────────────────────────────
  const updatePersonalInfo = useCallback((info: Partial<PersonalInfo>) =>
    setResumeData((p) => ({ ...p, personalInfo: { ...p.personalInfo, ...info } })), []);

  const updateEducation    = useCallback((education: Education[]) =>
    setResumeData((p) => ({ ...p, education })), []);

  const updateExperience   = useCallback((experience: Experience[]) =>
    setResumeData((p) => ({ ...p, experience })), []);

  const updateSkills       = useCallback((skills: Skill[]) =>
    setResumeData((p) => ({ ...p, skills })), []);

  const updateLanguages    = useCallback((languages: Language[]) =>
    setResumeData((p) => ({ ...p, languages })), []);

  const updateCertificates = useCallback((certificates: Certificate[]) =>
    setResumeData((p) => ({ ...p, certificates })), []);

  const updateTemplate     = useCallback((selectedTemplate: string) =>
    setResumeData((p) => ({ ...p, selectedTemplate })), []);

  const clearResume = useCallback(async () => {
    await deleteResumeMutation({ userId });
    setResumeData(DEFAULT_RESUME);
  }, [userId, deleteResumeMutation]);

  // ── Memoised value ───────────────────────────────────────────────────────
  const value = useMemo<ResumeContextType>(() => ({
    resumeData, hasSavedData, lastSaved, isSyncing,
    updatePersonalInfo, updateEducation, updateExperience,
    updateSkills, updateLanguages, updateCertificates,
    updateTemplate, clearResume,
  }), [
    resumeData, hasSavedData, lastSaved, isSyncing,
    updatePersonalInfo, updateEducation, updateExperience,
    updateSkills, updateLanguages, updateCertificates,
    updateTemplate, clearResume,
  ]);

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

// ── Hook ─
export function useResume(): ResumeContextType {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within <ResumeProvider>');
  return ctx;
}

//Granular selectors 
export const usePersonalInfo     = () => useResume().resumeData.personalInfo;
export const useEducation        = () => useResume().resumeData.education;
export const useExperience       = () => useResume().resumeData.experience;
export const useSkills           = () => useResume().resumeData.skills;
export const useLanguages        = () => useResume().resumeData.languages;
export const useCertificates     = () => useResume().resumeData.certificates;
export const useSelectedTemplate = () => useResume().resumeData.selectedTemplate;

