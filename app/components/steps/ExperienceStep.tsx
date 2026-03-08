'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import type { Experience } from '../../types/resume';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';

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
    const selectedDate = value ? new Date(value) : undefined;

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between text-left font-normal border-gray-300 focus:ring-2 h-11"
            style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
            onBlur={(e) => e.currentTarget.style.borderColor = ''}
            disabled={disabled}
          >
            {selectedDate ? format(selectedDate, 'PPP') : placeholder}
            <ChevronDown className="ml-2 h-4 w-4 opacity-60" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 shadow-lg rounded-xl" align="start">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) =>
              onChange(date ? date.toISOString() : '')
            }
            disabled={disabled}
            defaultMonth={selectedDate}
          />
        </PopoverContent>
      </Popover>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Work Experience
          </h3>
          <p className="text-gray-600">
            Add your professional experience
          </p>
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
                <h4 className="font-semibold text-gray-700">
                  Experience Entry
                </h4>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company *
                    </label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) =>
                        updateExperienceItem(exp.id, 'company', e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                      style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                      onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                      onBlur={(e) => e.currentTarget.style.borderColor = ''}
                      placeholder="Company Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Position *
                    </label>
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) =>
                        updateExperienceItem(exp.id, 'position', e.target.value)
                      }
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) =>
                      updateExperienceItem(exp.id, 'location', e.target.value)
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                    style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = ''}
                    placeholder="City, State"
                  />
                </div>

                {/* ✅ Date Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Start Date
                    </label>
                    <DatePickerField
                      value={exp.startDate}
                      onChange={(val) =>
                        updateExperienceItem(exp.id, 'startDate', val)
                      }
                      placeholder="Select start date"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <DatePickerField
                      value={exp.endDate}
                      onChange={(val) =>
                        updateExperienceItem(exp.id, 'endDate', val)
                      }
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
                    onChange={(e) =>
                      updateExperienceItem(exp.id, 'current', e.target.checked)
                    }
                    className="w-4 h-4 border-gray-300 rounded"
                    style={{ accentColor: 'rgb(102, 0, 148)' }}
                  />
                  <label
                    htmlFor={`current-${exp.id}`}
                    className="ml-2 text-sm text-gray-700"
                  >
                    Currently working here
                  </label>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={exp.description}
                    onChange={(e) =>
                      updateExperienceItem(exp.id, 'description', e.target.value)
                    }
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 resize-none"
                    style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = ''}
                    placeholder="Describe your responsibilities and achievements..."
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
