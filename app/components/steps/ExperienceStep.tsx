'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, CalendarIcon } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import type { Experience } from '../../types/resume';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useRef } from 'react';
import { Bold, Italic, List, Type } from 'lucide-react';

const FONTS = [
  { label: 'Default',         value: 'inherit' },
  { label: 'Arial',           value: 'Arial, sans-serif' },
  { label: 'Georgia',         value: 'Georgia, serif' },
  { label: 'Courier New',     value: '"Courier New", monospace' },
  { label: 'Times New Roman', value: '"Times New Roman", serif' },
  { label: 'Verdana',         value: 'Verdana, sans-serif' },
];

function RichTextEditor({
  value,
  onChange,
  placeholder = 'Describe your responsibilities and achievements...',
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

  const applyFormat = (command: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, val);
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
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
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
          className="w-full min-h-[120px] px-4 py-3 text-sm text-gray-800 outline-none"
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

export default function ExperienceStep() {
  const { resumeData, updateExperience } = useResume();
  const [experienceList, setExperienceList] = useState<Experience[]>(resumeData.experience);

  const updateExperienceList = (newList: Experience[]) => {
    setExperienceList(newList);
    updateExperience(newList);
  };

  const addExperience = () => {
    updateExperienceList([
      ...experienceList,
      {
        id: Date.now().toString(),
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }
    ]);
  };

  const removeExperience = (id: string) => {
    updateExperienceList(experienceList.filter(exp => exp.id !== id));
  };

  const updateExperienceItem = (
    id: string,
    field: keyof Experience,
    value: string | boolean
  ) => {
    updateExperienceList(
      experienceList.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  const DatePickerField = ({
    value,
    onChange,
    placeholder,
    disabled = false,
  }: {
    value: string;
    onChange: (date: string) => void;
    placeholder: string;
    disabled?: boolean;
  }) => {
    const [open, setOpen] = useState(false);
    const selectedDate = value ? new Date(value) : undefined;

    return (
      <Popover open={open && !disabled} onOpenChange={(o) => !disabled && setOpen(o)}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-between text-left font-normal border-gray-300 focus:ring-2 h-11",
              !selectedDate && "text-gray-400",
              disabled && "opacity-50 cursor-not-allowed bg-gray-100"
            )}
            style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
            onBlur={(e) => e.currentTarget.style.borderColor = ''}
          >
            <span className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-gray-400" />
              {selectedDate ? format(selectedDate, 'MMM yyyy') : placeholder}
            </span>
            <ChevronDown className="h-4 w-4 opacity-60" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0 shadow-lg rounded-xl" align="start">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              onChange(date ? date.toISOString() : '');
              setOpen(false);
            }}
            captionLayout="dropdown"
            fromYear={1980}
            toYear={new Date().getFullYear() + 5}
            defaultMonth={selectedDate}
            className="rounded-xl border"
            initialFocus
          />
        </PopoverContent>
      </Popover>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Work Experience</h3>
          <p className="text-gray-600">Add your professional experience</p>
        </div>
        <button
          onClick={addExperience}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors"
          style={{ backgroundColor: 'rgb(102, 0, 148)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(82, 0, 128)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(102, 0, 148)'}
        >
          <Plus size={20} />
          Add Experience
        </button>
      </div>

      <div className="space-y-6">
        {experienceList.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <p className="text-gray-500">
              No experience entries yet. Click "Add Experience" to get started.
            </p>
          </div>
        ) : (
          experienceList.map((exp) => (
            <div
              key={exp.id}
              className="p-6 border border-gray-200 rounded-lg space-y-4 bg-gray-50"
            >
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-gray-700">Experience Entry</h4>
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="space-y-4">
                {/* Company & Position */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateExperienceItem(exp.id, 'company', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                      style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                      onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                      onBlur={(e) => e.currentTarget.style.borderColor = ''}
                      placeholder="Company Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) => updateExperienceItem(exp.id, 'position', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                      style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                      onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                      onBlur={(e) => e.currentTarget.style.borderColor = ''}
                      placeholder="Job Title"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => updateExperienceItem(exp.id, 'location', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                    style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = ''}
                    placeholder="City, State"
                  />
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="block mb-1 text-sm font-medium text-gray-700">Start Date</Label>
                    <DatePickerField
                      value={exp.startDate}
                      onChange={(val) => updateExperienceItem(exp.id, 'startDate', val)}
                      placeholder="Select start date"
                    />
                  </div>
                  <div>
                    <Label className="block mb-1 text-sm font-medium text-gray-700">End Date</Label>
                    <DatePickerField
                      value={exp.endDate}
                      onChange={(val) => updateExperienceItem(exp.id, 'endDate', val)}
                      placeholder="Select end date"
                      disabled={exp.current}
                    />
                  </div>
                </div>

                {/* Current Checkbox */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id={`current-${exp.id}`}
                    checked={exp.current}
                    onChange={(e) => updateExperienceItem(exp.id, 'current', e.target.checked)}
                    className="w-4 h-4 border-gray-300 rounded"
                    style={{ accentColor: 'rgb(102, 0, 148)' }}
                  />
                  <label htmlFor={`current-${exp.id}`} className="ml-2 text-sm text-gray-700">
                    Currently working here
                  </label>
                </div>

                {/* ✅ Description - replaced textarea with RichTextEditor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <RichTextEditor
                    value={exp.description}
                    onChange={(val) => updateExperienceItem(exp.id, 'description', val)}
                  />
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}