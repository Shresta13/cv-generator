import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import type { ResumeData } from '../../types/resume';

interface ClassicTemplateProps {
  data: ResumeData;
}

export default function ClassicTemplate({ data }: ClassicTemplateProps) {
  const formatDate = (date: string) => {
    if (!date) return '';
    const [year, month] = date.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const toSafeUrl = (value: string) => {
    if (!value) return '';
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
  };

  const toDisplayUrl = (value: string) => value.replace(/^https?:\/\//i, '');

  return (
    <div className="bg-white p-8 shadow-lg" style={{ minHeight: '297mm' }}>
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex justify-center flex-wrap gap-3 text-sm text-gray-600">
          {data.personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span>{data.personalInfo.email}</span>
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span>{data.personalInfo.phone}</span>
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{data.personalInfo.location}</span>
            </div>
          )}
          {data.personalInfo.linkedin && (
            <a
              href={toSafeUrl(data.personalInfo.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-gray-800"
            >
              <Linkedin size={14} />
              <span>{toDisplayUrl(data.personalInfo.linkedin)}</span>
            </a>
          )}
          {data.personalInfo.github && (
            <a
              href={toSafeUrl(data.personalInfo.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-gray-800"
            >
              <Github size={14} />
              <span>{toDisplayUrl(data.personalInfo.github)}</span>
            </a>
          )}
        </div>
      </div>

      {/* ✅ FIX 1 — Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase tracking-wide border-b border-gray-300 pb-1">
            Summary
          </h2>
          <div
            className="text-gray-700 text-sm leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-1 [&_li]:mt-0.5 [&_strong]:font-bold [&_em]:italic"
            dangerouslySetInnerHTML={{ __html: data.personalInfo.summary }}
          />
        </div>
      )}

      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase tracking-wide border-b border-gray-300 pb-1">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-800">{exp.position}</h3>
                  <span className="text-sm text-gray-600">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-gray-600 italic mb-1">
                  {exp.company}{exp.location && `, ${exp.location}`}
                </p>

                {/* ✅ FIX 2 — Experience description */}
                {exp.description && (
                  <div
                    className="text-gray-700 text-sm [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-1 [&_li]:mt-0.5 [&_strong]:font-bold [&_em]:italic"
                    dangerouslySetInnerHTML={{ __html: exp.description }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase tracking-wide border-b border-gray-300 pb-1">
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-800">{edu.degree} in {edu.field}</h3>
                  <span className="text-sm text-gray-600">
                    {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                  </span>
                </div>
                <p className="text-gray-600 italic">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase tracking-wide border-b border-gray-300 pb-1">
            Skills
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.skills.map((skill) => (
              <div key={skill.id} className="text-sm text-gray-700">
                <span className="font-semibold">{skill.name}</span> - {skill.level}
              </div>
            ))}
          </div>
        </div>
      )}

      {data.languages.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase tracking-wide border-b border-gray-300 pb-1">
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {data.languages.map((language) => (
              <div key={language.id} className="text-sm text-gray-700">
                <span className="font-semibold">{language.name}</span> - {language.level}
              </div>
            ))}
          </div>
        </div>
      )}

      {data.certificates.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase tracking-wide border-b border-gray-300 pb-1">
            Certifications
          </h2>
          <div className="space-y-2">
            {data.certificates.map((cert) => (
              <div key={cert.id} className="text-sm">
                <span className="font-semibold text-gray-800">{cert.name}</span>
                <span className="text-gray-600"> - {cert.issuer}</span>
                {cert.date && <span className="text-gray-500"> ({formatDate(cert.date)})</span>}
                {cert.credentialId && <div className="text-gray-500">ID: {cert.credentialId}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}