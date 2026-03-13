import type { ResumeData } from "../../types/resume";

interface LatexTemplateProps {
  data: ResumeData;
}

export default function LatexTemplate({ data }: LatexTemplateProps) {
  const formatDate = (date: string) => {
    if (!date) return "";
    const [year, month] = date.split("-");
    const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const toSafeUrl = (value: string) => {
    if (!value) return "";
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
  };

  const toDisplayUrl = (value: string) => value.replace(/^https?:\/\//i, "");

  return (
    <div
      className="bg-white px-16 py-12"
      style={{ minHeight: "297mm", fontFamily: '"Computer Modern", "Latin Modern", Georgia, serif', fontSize: "11px", color: "#000" }}
    >
      {/* Name */}
      <div className="text-center mb-1">
        <h1 style={{ fontSize: "24px", fontWeight: "normal", letterSpacing: "0.05em", marginBottom: "6px" }}>
          {data.personalInfo.fullName || "Your Name"}
        </h1>

        {/* Contact row */}
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs" style={{ color: "#000" }}>
          {data.personalInfo.email && (
            <span>{data.personalInfo.email}</span>
          )}
          {data.personalInfo.phone && (
            <>
              <span style={{ color: "#999" }}>|</span>
              <span>{data.personalInfo.phone}</span>
            </>
          )}
          {data.personalInfo.location && (
            <>
              <span style={{ color: "#999" }}>|</span>
              <span>{data.personalInfo.location}</span>
            </>
          )}
          {data.personalInfo.linkedin && (
            <>
              <span style={{ color: "#999" }}>|</span>
              <a
                href={toSafeUrl(data.personalInfo.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#00008B", textDecoration: "underline" }}
              >
                {toDisplayUrl(data.personalInfo.linkedin)}
              </a>
            </>
          )}
          {data.personalInfo.github && (
            <>
              <span style={{ color: "#999" }}>|</span>
              <a
                href={toSafeUrl(data.personalInfo.github)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#00008B", textDecoration: "underline" }}
              >
                {toDisplayUrl(data.personalInfo.github)}
              </a>
            </>
          )}
        </div>
      </div>

      {/* Horizontal rule under header */}
      <hr style={{ borderTop: "1px solid #000", margin: "8px 0 10px 0" }} />

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="mb-4">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid #000",
              paddingBottom: "2px",
              marginBottom: "6px",
            }}
          >
            Summary
          </div>
          <div
            className="text-xs leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-1 [&_li]:mt-0.5 [&_strong]:font-bold [&_em]:italic"
            style={{ textAlign: "justify" }}
            dangerouslySetInnerHTML={{ __html: data.personalInfo.summary }}
          />
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-4">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid #000",
              paddingBottom: "2px",
              marginBottom: "6px",
            }}
          >
            Experience
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontWeight: "bold", fontSize: "11px" }}>{exp.position}</span>
                  <span style={{ fontSize: "10px", fontStyle: "italic" }}>
                    {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontStyle: "italic", fontSize: "10px" }}>
                    {exp.company}{exp.location && `, ${exp.location}`}
                  </span>
                </div>
                {exp.description && (
                  <div
                    className="mt-1 text-xs leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-1 [&_li]:mt-0.5 [&_strong]:font-bold [&_em]:italic"
                    dangerouslySetInnerHTML={{ __html: exp.description }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-4">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid #000",
              paddingBottom: "2px",
              marginBottom: "6px",
            }}
          >
            Education
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontWeight: "bold", fontSize: "11px" }}>
                    {edu.degree} in {edu.field}
                  </span>
                  <span style={{ fontSize: "10px", fontStyle: "italic" }}>
                    {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                  </span>
                </div>
                <div style={{ fontStyle: "italic", fontSize: "10px" }}>{edu.institution}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-4">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid #000",
              paddingBottom: "2px",
              marginBottom: "6px",
            }}
          >
            Skills
          </div>
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs">
            {data.skills.map((skill, index) => (
              <span key={skill.id}>
                <span style={{ fontWeight: "bold" }}>{skill.name}</span>
                <span style={{ color: "#444" }}> ({skill.level})</span>
                {index < data.skills.length - 1 && <span style={{ color: "#999" }}>,</span>}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div className="mb-4">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid #000",
              paddingBottom: "2px",
              marginBottom: "6px",
            }}
          >
            Languages
          </div>
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs">
            {data.languages.map((lang, index) => (
              <span key={lang.id}>
                <span style={{ fontWeight: "bold" }}>{lang.name}</span>
                <span style={{ color: "#444" }}> ({lang.level})</span>
                {index < data.languages.length - 1 && <span style={{ color: "#999" }}>,</span>}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certificates.length > 0 && (
        <div className="mb-4">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid #000",
              paddingBottom: "2px",
              marginBottom: "6px",
            }}
          >
            Certifications
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {data.certificates.map((cert) => (
              <div key={cert.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span style={{ fontWeight: "bold" }}>{cert.name}</span>
                  <span style={{ fontStyle: "italic", color: "#444" }}> — {cert.issuer}</span>
                  {cert.credentialId && (
                    <span style={{ color: "#666" }}> (ID: {cert.credentialId})</span>
                  )}
                </div>
                {cert.date && (
                  <span style={{ fontStyle: "italic", fontSize: "10px" }}>
                    {formatDate(cert.date)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}