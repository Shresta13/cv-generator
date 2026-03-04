'use client';

import { useResume } from '../context/ResumeContext';
import ClassicTemplate from './templates/ClassicTemplate';

const templates = [{ id: 'classic', name: 'Classic', component: ClassicTemplate }];

export default function ResumePreview() {
  const { resumeData, updateTemplate } = useResume();

  const currentTemplate = templates.find((t) => t.id === resumeData.selectedTemplate) || templates[0];
  const TemplateComponent = currentTemplate.component;

  return (
    <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-3">Preview</h2>
          <div className="flex gap-2">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => updateTemplate(template.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  resumeData.selectedTemplate === template.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>

        <div className="shadow-xl">
          <TemplateComponent data={resumeData} />
        </div>
      </div>
    </div>
  );
}
