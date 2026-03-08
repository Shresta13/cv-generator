'use client'

import { useState } from 'react'
import { Plus, Trash2, ChevronDown, CalendarIcon } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'
import type { Education } from '../../types/resume'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

export default function EducationStep() {
  const { resumeData, updateEducation } = useResume()
  const [educationList, setEducationList] = useState<Education[]>(resumeData.education)

  const updateEducationList = (newList: Education[]) => {
    setEducationList(newList)
    updateEducation(newList)
  }

  const addEducation = () => {
    updateEducationList([
      ...educationList,
      {
        id: Date.now().toString(),
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        current: false,
      },
    ])
  }

  const removeEducation = (id: string) => {
    updateEducationList(educationList.filter((edu) => edu.id !== id))
  }

  const updateEducationItem = (
    id: string,
    field: keyof Education,
    value: string | boolean
  ) => {
    updateEducationList(
      educationList.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    )
  }

  const DatePickerField = ({
    value,
    onChange,
    placeholder,
    disabled = false,
  }: {
    value: string
    onChange: (date: string) => void
    placeholder: string
    disabled?: boolean
  }) => {
    const [open, setOpen] = useState(false)
    const selectedDate = value ? new Date(value) : undefined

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
              onChange(date ? date.toISOString() : '')
              setOpen(false)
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
    )
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h3 className="text-3xl font-semibold" style={{ color: 'rgb(102, 0, 148)' }}>
            Education
          </h3>
          <p className="text-gray-600 mt-3 text-base">
            Add your educational background
          </p>
        </div>

        <Button
          onClick={addEducation}
          className="flex items-center gap-1 text-white px-5 py-2 rounded-lg"
          style={{ backgroundColor: 'rgb(102, 0, 148)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(82, 0, 128)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(102, 0, 148)'}
        >
          <Plus size={18} />
          Add Education
        </Button>
      </div>

      {/* Education Entries */}
      <div className="space-y-5">
        {educationList.length === 0 ? (
          <div className="text-center py-24 border-2 border-dashed border-gray-300 rounded-2xl text-gray-500">
            No education entries yet. Click "Add Education" to get started.
          </div>
        ) : (
          educationList.map((edu) => (
            <div
              key={edu.id}
              className="p-5 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-10 hover:shadow-md transition-all duration-200"
            >
              {/* Card Header */}
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <h4 className="font-semibold text-gray-800 text-xl">Education Entry</h4>
                <Button
                  variant="ghost"
                  className="text-red-500 hover:text-red-700"
                  onClick={() => removeEducation(edu.id)}
                >
                  <Trash2 size={20} />
                </Button>
              </div>

              {/* Form Fields */}
              <div className="space-y-8 pt-4">
                {/* Institution */}
                <div>
                  <Label htmlFor={`institution-${edu.id}`} className="block mb-3 text-sm font-medium text-gray-700">
                    Institution *
                  </Label>
                  <Input
                    id={`institution-${edu.id}`}
                    placeholder="University Name"
                    value={edu.institution}
                    onChange={(e) => updateEducationItem(edu.id, 'institution', e.target.value)}
                    className="h-11"
                  />
                </div>

                {/* Degree & Field */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <Label htmlFor={`degree-${edu.id}`} className="block mb-3 text-sm font-medium text-gray-700">
                      Degree *
                    </Label>
                    <Input
                      id={`degree-${edu.id}`}
                      placeholder="Bachelor's, Master's, etc."
                      value={edu.degree}
                      onChange={(e) => updateEducationItem(edu.id, 'degree', e.target.value)}
                      className="h-11"
                    />
                  </div>
                  <div>
                    <Label htmlFor={`field-${edu.id}`} className="block mb-3 text-sm font-medium text-gray-700">
                      Field of Study *
                    </Label>
                    <Input
                      id={`field-${edu.id}`}
                      placeholder="Computer Science, etc."
                      value={edu.field}
                      onChange={(e) => updateEducationItem(edu.id, 'field', e.target.value)}
                      className="h-11"
                    />
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <Label className="block mb-3 text-sm font-medium text-gray-700">Start Date</Label>
                    <DatePickerField
                      value={edu.startDate}
                      onChange={(val) => updateEducationItem(edu.id, 'startDate', val)}
                      placeholder="Select start date"
                    />
                  </div>
                  <div>
                    <Label className="block mb-3 text-sm font-medium text-gray-700">End Date</Label>
                    <DatePickerField
                      value={edu.endDate}
                      onChange={(val) => updateEducationItem(edu.id, 'endDate', val)}
                      placeholder="Select end date"
                      disabled={edu.current}
                    />
                  </div>
                </div>

                {/* Currently studying */}
                <div className="flex items-center gap-3 pt-2">
                  <input
                    type="checkbox"
                    id={`current-${edu.id}`}
                    checked={edu.current}
                    onChange={(e) => updateEducationItem(edu.id, 'current', e.target.checked)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <Label htmlFor={`current-${edu.id}`} className="text-sm font-medium text-gray-700">
                    Currently studying here
                  </Label>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}