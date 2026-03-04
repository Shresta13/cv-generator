'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Sidebar from './Sidebar';
import ResumePreview from './ResumePreview';
import PersonalInfoStep from './steps/PersonalInfoStep';
import EducationStep from './steps/EducationStep';
import ExperienceStep from './steps/ExperienceStep';
import SkillsStep from './steps/SkillsStep';
import CertificatesStep from './steps/CertificatesStep';
import { useResume } from '../context/ResumeContext';

const steps = [
  { number: 1, title: 'Personal Info', component: PersonalInfoStep },
  { number: 2, title: 'Education', component: EducationStep },
  { number: 3, title: 'Experience', component: ExperienceStep },
  { number: 4, title: 'Skills', component: SkillsStep },
  { number: 5, title: 'Certificates', component: CertificatesStep }
];

export default function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(1);
  const { resumeData } = useResume();

  const CurrentStepComponent = steps[currentStep - 1].component;

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          resumeData.personalInfo.fullName &&
          resumeData.personalInfo.email &&
          resumeData.personalInfo.phone &&
          resumeData.personalInfo.location
        );
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    } else {
      alert('Please fill in all required fields before proceeding.');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentStep={currentStep} steps={steps} />

      <div className="flex-1 flex">
        <div className="w-1/2 flex flex-col">
          <div className="flex-1 overflow-y-auto p-8">
            <CurrentStepComponent />
          </div>

          <div className="border-t border-gray-200 p-6 bg-white">
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center gap-2 px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
                Previous
              </button>

              <div className="text-sm text-gray-600">
                Step {currentStep} of {steps.length}
              </div>

              {currentStep < steps.length ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Next
                  <ChevronRight size={20} />
                </button>
              ) : (
                <button
                  onClick={() => alert('Resume completed! You can now download or save it.')}
                  className="px-6 py-2 text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Complete
                </button>
              )}
            </div>
          </div>
        </div>

        <ResumePreview />
      </div>
    </div>
  );
}
