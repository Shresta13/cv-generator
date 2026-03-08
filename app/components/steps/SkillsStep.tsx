'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import type { Skill } from '../../types/resume';

export default function SkillsStep() {
  const { resumeData, updateSkills } = useResume();
  const [skillsList, setSkillsList] = useState<Skill[]>(resumeData.skills);

  const updateSkillsList = (newList: Skill[]) => {
    setSkillsList(newList);
    updateSkills(newList);
  };

  const addSkill = () => {
    updateSkillsList([
      ...skillsList,
      {
        id: Date.now().toString(),
        name: '',
        level: 'intermediate'
      }
    ]);
  };

  const removeSkill = (id: string) => {
    updateSkillsList(skillsList.filter(skill => skill.id !== id));
  };

  const updateSkillItem = (id: string, field: keyof Skill, value: string) => {
    updateSkillsList(skillsList.map(skill =>
      skill.id === id ? { ...skill, [field]: value } : skill
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Skills</h3>
          <p className="text-gray-600">Add your professional skills</p>
        </div>
        <button
          onClick={addSkill}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors"
          style={{ backgroundColor: 'rgb(102, 0, 148)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(82, 0, 128)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(102, 0, 148)'}
        >
          <Plus size={20} />
          Add Skill
        </button>
      </div>

      <div className="space-y-4">
        {skillsList.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <p className="text-gray-500">No skills yet. Click "Add Skill" to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillsList.map((skill) => (
              <div key={skill.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <div className="flex items-start gap-3">
                  <div className="flex-1 space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Skill Name *
                      </label>
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) => updateSkillItem(skill.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                        style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                        onFocus={(e) => e.target.style.borderColor = 'rgb(102, 0, 148)'}
                        onBlur={(e) => e.target.style.borderColor = ''}
                        placeholder="e.g., JavaScript, Project Management"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Proficiency Level
                      </label>
                      <select
                        value={skill.level}
                        onChange={(e) => updateSkillItem(skill.id, 'level', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                        style={{ '--tw-ring-color': 'rgb(102, 0, 148)' } as React.CSSProperties}
                        onFocus={(e) => e.target.style.borderColor = 'rgb(102, 0, 148)'}
                        onBlur={(e) => e.target.style.borderColor = ''}
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="expert">Expert</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={() => removeSkill(skill.id)}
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

