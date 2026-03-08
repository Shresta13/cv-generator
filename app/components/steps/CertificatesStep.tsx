'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import type { Certificate } from '../../types/resume';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';

export default function CertificatesStep() {
  const { resumeData, updateCertificates } = useResume();
  const [certificatesList, setCertificatesList] = useState<Certificate[]>(
    resumeData.certificates
  );

  const updateCertificatesList = (newList: Certificate[]) => {
    setCertificatesList(newList);
    updateCertificates(newList);
  };

  const addCertificate = () => {
    updateCertificatesList([
      ...certificatesList,
      {
        id: Date.now().toString(),
        name: '',
        issuer: '',
        credentialId: '',
        date: '',
      },
    ]);
  };

  const removeCertificate = (id: string) => {
    updateCertificatesList(
      certificatesList.filter((cert) => cert.id !== id)
    );
  };

  const updateCertificateItem = (
    id: string,
    field: keyof Certificate,
    value: string
  ) => {
    updateCertificatesList(
      certificatesList.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      )
    );
  };

  const DatePickerField = ({
    value,
    onChange,
    placeholder,
  }: {
    value: string;
    onChange: (date: string) => void;
    placeholder: string;
  }) => {
    const selectedDate = value ? new Date(value) : undefined;

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between text-left font-normal h-11 border-gray-300 focus:ring-2"
            style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
            onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
            onBlur={(e) => e.currentTarget.style.borderColor = ''}
          >
            {selectedDate
              ? format(selectedDate, 'MMMM yyyy')
              : placeholder}
            <ChevronDown className="ml-2 h-4 w-4 opacity-60" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-auto p-0 shadow-lg rounded-xl"
          align="start"
        >
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) =>
              onChange(date ? date.toISOString() : '')
            }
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
            Certificates
          </h3>
          <p className="text-gray-600">
            Add your professional certifications
          </p>
        </div>

        <button
          onClick={addCertificate}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors"
          style={{ backgroundColor: 'rgb(102, 0, 148)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(82, 0, 128)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(102, 0, 148)'}
        >
          <Plus size={20} />
          Add Certificate
        </button>
      </div>

      <div className="space-y-4">
        {certificatesList.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <p className="text-gray-500">
              No certificates yet. Click "Add Certificate" to get started.
            </p>
          </div>
        ) : (
          certificatesList.map((cert) => (
            <div
              key={cert.id}
              className="p-6 border border-gray-200 rounded-xl space-y-4 bg-gray-50"
            >
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-gray-700">
                  Certificate Entry
                </h4>
                <button
                  onClick={() => removeCertificate(cert.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="space-y-4">
                
                {/* Certificate Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certificate Name *
                  </label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) =>
                      updateCertificateItem(cert.id, 'name', e.target.value)
                    }
                    className="w-full px-4 py-2 h-11 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                    style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = ''}
                  />
                </div>

                {/* Issuer + Certificate ID + Date */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  {/* Issuer */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Issuing Organization *
                    </label>
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) =>
                        updateCertificateItem(cert.id, 'issuer', e.target.value)
                      }
                      className="w-full px-4 py-2 h-11 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                      style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                      onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                      onBlur={(e) => e.currentTarget.style.borderColor = ''}
                    />
                  </div>

                  {/* Certificate ID */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Certificate ID
                    </label>
                    <input
                      type="text"
                      value={cert.credentialId}
                      onChange={(e) =>
                        updateCertificateItem(cert.id, 'credentialId', e.target.value)
                      }
                      className="w-full px-4 py-2 h-11 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                      style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                      onFocus={(e) => e.currentTarget.style.borderColor = 'rgb(102, 0, 148)'}
                      onBlur={(e) => e.currentTarget.style.borderColor = ''}
                    />
                  </div>

                  {/* Issue Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Issue Date
                    </label>
                    <DatePickerField
                      value={cert.date}
                      onChange={(value) =>
                        updateCertificateItem(cert.id, 'date', value)
                      }
                      placeholder="Select issue date"
                    />
                  </div>

                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}