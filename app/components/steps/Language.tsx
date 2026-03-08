'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import type { Language } from '../../types/resume';

export default function LanguageStep() {
  const { resumeData, updateLanguages } = useResume();
  const [languageList, setLanguageList] = useState<Language[]>(resumeData.languages);

  const updateLanguageList = (newList: Language[]) => {
    setLanguageList(newList);
    updateLanguages(newList);
  };

  const addLanguage = () => {
    updateLanguageList([
      ...languageList,
      {
        id: Date.now().toString(),
        name: '',
        level: 'conversational'
      }
    ]);
  };

  const removeLanguage = (id: string) => {
    updateLanguageList(languageList.filter(lang => lang.id !== id));
  };

  const updateLanguageItem = (id: string, field: keyof Language, value: string) => {
    updateLanguageList(languageList.map(lang =>
      lang.id === id ? { ...lang, [field]: value } : lang
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Languages</h3>
          <p className="text-gray-600">Add languages you speak</p>
        </div>
        <button
          onClick={addLanguage}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors"
          style={{ backgroundColor: 'rgb(102, 0, 148)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(82, 0, 128)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(102, 0, 148)'}
        >
          <Plus size={20} />
          Add Language
        </button>
      </div>

      <div className="space-y-4">
        {languageList.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <p className="text-gray-500">No languages yet. Click "Add Language" to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {languageList.map((lang) => (
              <div key={lang.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <div className="flex items-start gap-3">
                  <div className="flex-1 space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Language Name *
                      </label>
                      <input
                        type="text"
                        value={lang.name}
                        onChange={(e) => updateLanguageItem(lang.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                        style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                        onFocus={(e) => e.target.style.borderColor = 'rgb(102, 0, 148)'}
                        onBlur={(e) => e.target.style.borderColor = ''}
                        placeholder="e.g., English, Spanish, French"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Proficiency Level
                      </label>
                      <select
                        value={lang.level}
                        onChange={(e) => updateLanguageItem(lang.id, 'level', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                        style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                        onFocus={(e) => e.target.style.borderColor = 'rgb(102, 0, 148)'}
                        onBlur={(e) => e.target.style.borderColor = ''}
                      >
                        <option value="beginner">Beginner</option>
                        <option value="conversational">Conversational</option>
                        <option value="professional">Professional</option>
                        <option value="native">Native / Bilingual</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={() => removeLanguage(lang.id)}
                    className="text-red-500 hover:text-red-700 transition-colors mt-6"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}