'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Bold, Italic, List, Type } from 'lucide-react';

const FONTS = [
  { label: 'Default',        value: 'inherit' },
  { label: 'Arial',          value: 'Arial, sans-serif' },
  { label: 'Georgia',        value: 'Georgia, serif' },
  { label: 'Courier New',    value: '"Courier New", monospace' },
  { label: 'Times New Roman',value: '"Times New Roman", serif' },
  { label: 'Verdana',        value: 'Verdana, sans-serif' },
];

function RichTextEditor({
  value,
  onChange,
  placeholder = 'Briefly describe your experience, strengths, and career goals...',
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedFont, setSelectedFont] = useState('inherit');
  const [isInitialized, setIsInitialized] = useState(false);
  const accentColor = 'rgb(102, 0, 148)';

  const applyFormat = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    onChange(editorRef.current?.innerHTML ?? '');
  };

  // Initialize content only once when component mounts
  const handleInitialize = () => {
    if (editorRef.current && !isInitialized && value) {
      editorRef.current.innerHTML = value;
      setIsInitialized(true);
    }
  };

  const handleFontChange = (font: string) => {
    setSelectedFont(font);
    applyFormat('fontName', font);
  };

  const ToolbarBtn = ({
    onClick,
    title,
    children,
  }: {
    onClick: () => void;
    title: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      className="p-1.5 rounded hover:bg-purple-100 hover:text-purple-800 text-gray-600 transition"
    >
      {children}
    </button>
  );

  return (
    <>
      <div
        className="rounded-lg border border-gray-300 overflow-hidden transition-all"
        style={{
          borderColor: isFocused ? accentColor : '',
          boxShadow: isFocused ? `0 0 0 2px rgba(102,0,148,0.15)` : '',
        }}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-1 px-2 py-1.5 bg-gray-50 border-b border-gray-200">

          {/* Font selector */}
          <div className="flex items-center gap-1 mr-1">
            <Type className="h-3.5 w-3.5 text-gray-400" />
            <select
              value={selectedFont}
              onChange={(e) => handleFontChange(e.target.value)}
              className="text-xs border border-gray-200 rounded px-1.5 py-1 bg-white text-gray-700 focus:outline-none focus:ring-1 cursor-pointer"
              style={{ '--tw-ring-color': accentColor } as React.CSSProperties}
            >
              {FONTS.map((f) => (
                <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="w-px h-5 bg-gray-200 mx-0.5" />

          <ToolbarBtn onClick={() => applyFormat('bold')} title="Bold">
            <Bold className="h-4 w-4" />
          </ToolbarBtn>

          <ToolbarBtn onClick={() => applyFormat('italic')} title="Italic">
            <Italic className="h-4 w-4" />
          </ToolbarBtn>

          <div className="w-px h-5 bg-gray-200 mx-0.5" />

          <ToolbarBtn onClick={() => applyFormat('insertUnorderedList')} title="Bullet List">
            <List className="h-4 w-4" />
          </ToolbarBtn>
        </div>

        {/* Editable area */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={() => onChange(editorRef.current?.innerHTML ?? '')}
          onFocus={() => { handleInitialize(); setIsFocused(true); }}
          onBlur={() => setIsFocused(false)}
          data-placeholder={placeholder}
          className="w-full min-h-36 px-4 py-3 text-sm text-gray-800 outline-none resize-y overflow-auto"
          style={{ lineHeight: '1.7' }}
        />
      </div>

      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
        [contenteditable] ul {
          list-style-type: disc;
          padding-left: 1.4rem;
          margin: 4px 0;
        }
        [contenteditable] li {
          margin: 2px 0;
        }
      `}</style>
    </>
  );
}

export default function PersonalInfoStep() {
  const { resumeData, updatePersonalInfo } = useResume();
  const { personalInfo } = resumeData;

  const handleChange =
    (field: keyof typeof personalInfo) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      updatePersonalInfo({ [field]: e.target.value });
    };

  return (
    <div className="max-w-3xl mx-auto">

      {/* Header */}
      <div className="mb-8 text-center">
        <h3
          className="text-3xl font-semibold tracking-tight"
          style={{ color: 'rgb(102, 0, 148)' }}
        >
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
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            value={personalInfo.fullName}
            onChange={handleChange('fullName')}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 transition"
            style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
          />
        </div>

        {/* Email + Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={handleChange('email')}
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 transition"
              style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={handleChange('phone')}
              placeholder="+1 (555) 123-4567"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 transition"
              style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
          <input
            type="text"
            value={personalInfo.location}
            onChange={handleChange('location')}
            placeholder="San Francisco, CA"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 transition"
            style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
          />
        </div>

        {/* LinkedIn + GitHub */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
            <input
              type="url"
              value={personalInfo.linkedin}
              onChange={handleChange('linkedin')}
              placeholder="https://linkedin.com/in/username"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 transition"
              style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">GitHub</label>
            <input
              type="url"
              value={personalInfo.github}
              onChange={handleChange('github')}
              placeholder="https://github.com/username"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 transition"
              style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Professional Summary — now with rich text editor */}
        <div className="border-t border-gray-200 pt-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Professional Summary
          </label>
          <RichTextEditor
            value={personalInfo.summary}
            onChange={(val) => updatePersonalInfo({ summary: val })}
          />
        </div>

      </div>
    </div>
  );
}