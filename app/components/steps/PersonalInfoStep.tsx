'use client';

import type { ChangeEvent } from 'react';
import { useResume } from '../../context/ResumeContext';

export default function PersonalInfoStep() {
  const { resumeData, updatePersonalInfo } = useResume();
  const { personalInfo } = resumeData;

  const handleChange =
    (field: keyof typeof personalInfo) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updatePersonalInfo({
        [field]: e.target.value,
      });
    };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <h3 className="text-3xl font-semibold text-blue-700 tracking-tight">
          Personal Information
        </h3>
        <p className="text-gray-500 mt-2">
          Enter your contact details and a short professional summary.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white p-8 rounded-xl shadow-md space-y-6 border border-gray-200">
        
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={personalInfo.fullName}
            onChange={handleChange('fullName')}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        {/* Email + Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={handleChange('email')}
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone *
            </label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={handleChange('phone')}
              placeholder="+1 (555) 123-4567"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            value={personalInfo.location}
            onChange={handleChange('location')}
            placeholder="San Francisco, CA"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        {/* LinkedIn + GitHub */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              LinkedIn
            </label>
            <input
              type="url"
              value={personalInfo.linkedin}
              onChange={handleChange('linkedin')}
              placeholder="https://linkedin.com/in/username"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub
            </label>
            <input
              type="url"
              value={personalInfo.github}
              onChange={handleChange('github')}
              placeholder="https://github.com/username"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="border-t border-gray-200 pt-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Professional Summary
          </label>
          <textarea
            value={personalInfo.summary}
            onChange={handleChange('summary')}
            rows={5}
            placeholder="Briefly describe your experience, strengths, and career goals..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition resize-none"
          />
        </div>
      </div>
    </div>
  );
}