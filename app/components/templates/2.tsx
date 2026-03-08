import { Mail, Phone, MapPin, Linkedin, Github, Calendar } from "lucide-react";
import type { ResumeData } from "../../types/resume";

interface ModernTemplateProps {
  data: ResumeData;
}

export default function ModernTemplate({ data }: ModernTemplateProps) {
  const formatDate = (date: string) => {
    if (!date) return "";
    const [year, month] = date.split("-");
    const monthNames = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const toSafeUrl = (value: string) => {
    if (!value) return "";
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
  };

  const toDisplayUrl = (value: string) =>
    value.replace(/^https?:\/\//i, "");

  return (
    <div className="bg-white shadow-lg" style={{ minHeight: "297mm" }}>
      
      {/* Header */}
      <div className="bg-gray-900 text-white p-8">
        <h1 className="text-4xl font-bold">
          {data.personalInfo.fullName || "Your Name"}
        </h1>

        {data.personalInfo.title && (
          <p className="text-xl opacity-90 mt-1">
            {data.personalInfo.title}
          </p>
        )}

        <div className="flex flex-wrap gap-4 mt-6 text-sm">

          {data.personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4"/>
              <span>{data.personalInfo.email}</span>
            </div>
          )}

          {data.personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4"/>
              <span>{data.personalInfo.phone}</span>
            </div>
          )}

          {data.personalInfo.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4"/>
              <span>{data.personalInfo.location}</span>
            </div>
          )}

          {data.personalInfo.linkedin && (
            <a
              href={toSafeUrl(data.personalInfo.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Linkedin className="w-4 h-4"/>
              <span>{toDisplayUrl(data.personalInfo.linkedin)}</span>
            </a>
          )}

          {data.personalInfo.github && (
            <a
              href={toSafeUrl(data.personalInfo.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <Github className="w-4 h-4"/>
              <span>{toDisplayUrl(data.personalInfo.github)}</span>
            </a>
          )}

        </div>
      </div>

      {/* Content */}
      <div className="p-8">

        {/* ✅ FIX 1 — Summary */}
        {data.personalInfo.summary && (
          <section className="mb-8">
            <h2 className="text-2xl mb-4 pb-2 border-b border-gray-300">
              Professional Summary
            </h2>
            <div
              className="text-gray-700 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-1 [&_li]:mt-0.5 [&_strong]:font-bold [&_em]:italic"
              dangerouslySetInnerHTML={{ __html: data.personalInfo.summary }}
            />
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl mb-4 pb-2 border-b border-gray-300">
              Work Experience
            </h2>

            <div className="space-y-6">
              {data.experience.map((exp) => (
                <div key={exp.id}>

                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold">
                        {exp.position}
                      </h3>
                      <p className="text-gray-600">
                        {exp.company}
                        {exp.location && `, ${exp.location}`}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4"/>
                      <span>
                        {formatDate(exp.startDate)} -{" "}
                        {exp.current ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>
                  </div>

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

          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl mb-4 pb-2 border-b border-gray-300">
              Education
            </h2>

            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>

                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl">
                        {edu.degree} in {edu.field}
                      </h3>

                      <p className="text-gray-600">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4"/>
                      <span>
                        {formatDate(edu.startDate)} -{" "}
                        {edu.current ? "Present" : formatDate(edu.endDate)}
                      </span>
                    </div>

                  </div>

                </div>
              ))}
            </div>

          </section>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl mb-4 pb-2 border-b border-gray-300">
              Skills
            </h2>

            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-3 py-1 bg-gray-200 rounded-full text-sm"
                >
                  {skill.name} ({skill.level})
                </span>
              ))}
            </div>

          </section>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <section className="mb-8">

            <h2 className="text-2xl mb-4 pb-2 border-b border-gray-300">
              Languages
            </h2>

            <div className="flex flex-wrap gap-2">
              {data.languages.map((language) => (
                <span
                  key={language.id}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{ backgroundColor: 'rgb(230, 220, 240)', color: 'rgb(102, 0, 148)' }}
                >
                  {language.name} ({language.level})
                </span>
              ))}
            </div>

          </section>
        )}

        {/* Certifications */}
        {data.certificates.length > 0 && (
          <section>

            <h2 className="text-2xl mb-4 pb-2 border-b border-gray-300">
              Certifications
            </h2>

            <div className="space-y-3">
              {data.certificates.map((cert) => (
                <div key={cert.id} className="flex justify-between">
                  <div>
                    <h4 className="font-semibold">{cert.name}</h4>
                    <p className="text-gray-600 text-sm">{cert.issuer}</p>
                  </div>
                  {cert.date && (
                    <span className="text-sm text-gray-500">
                      {formatDate(cert.date)}
                    </span>
                  )}
                </div>
              ))}
            </div>

          </section>
        )}

      </div>
    </div>
  );
}