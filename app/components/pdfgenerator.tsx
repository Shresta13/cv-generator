import jsPDF from 'jspdf';
import type { ResumeData } from '../types/resume';

const ACCENT = [102, 0, 148] as const;
const BLACK  = [0, 0, 0] as const;
const GRAY   = [100, 100, 100] as const;
const LGRAY  = [180, 180, 180] as const;

const formatDate = (date: string) => {
  if (!date) return '';
  const [year, month] = date.split('-');
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
};

const stripHtml = (html: string) => {
  if (!html) return '';
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<li>/gi, '• ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

export function generateClassicPDF(data: ResumeData) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW  = doc.internal.pageSize.getWidth();
  const pageH  = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentW = pageW - margin * 2;
  let y = 20;

  const checkNewPage = (needed: number) => {
    if (y + needed > pageH - 15) {
      doc.addPage();
      y = 20;
    }
  };

  const sectionTitle = (title: string) => {
    checkNewPage(12);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...BLACK);
    doc.text(title.toUpperCase(), margin, y);
    y += 2;
    doc.setDrawColor(...LGRAY);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageW - margin, y);
    y += 5;
  };

  // ── Name ──
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...BLACK);
  doc.text(data.personalInfo.fullName || 'Your Name', pageW / 2, y, { align: 'center' });
  y += 7;

  // ── Contact ──
  const contacts = [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.location,
    data.personalInfo.linkedin,
    data.personalInfo.github,
  ].filter(Boolean).join('  |  ');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...GRAY);
  doc.text(contacts, pageW / 2, y, { align: 'center' });
  y += 3;

  doc.setDrawColor(...BLACK);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageW - margin, y);
  y += 6;

  // ── Summary ──
  if (data.personalInfo.summary) {
    sectionTitle('Summary');
    const text = stripHtml(data.personalInfo.summary);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(text, contentW);
    checkNewPage(lines.length * 4.5);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 2;
  }

  // ── Experience ──
  if (data.experience.length > 0) {
    sectionTitle('Professional Experience');
    data.experience.forEach((exp) => {
      checkNewPage(20);

      // Position + Date on same line
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...BLACK);
      doc.text(exp.position || '', margin, y);

      const dateStr = `${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...GRAY);
      doc.text(dateStr, pageW - margin, y, { align: 'right' });
      y += 5;

      // Company
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(`${exp.company}${exp.location ? `, ${exp.location}` : ''}`, margin, y);
      y += 5;

      // Description
      if (exp.description) {
        const desc = stripHtml(exp.description);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...BLACK);
        const lines = doc.splitTextToSize(desc, contentW);
        checkNewPage(lines.length * 4.5);
        doc.text(lines, margin, y);
        y += lines.length * 4.5 + 3;
      }

      y += 2;
    });
  }

  // ── Education ──
  if (data.education.length > 0) {
    sectionTitle('Education');
    data.education.forEach((edu) => {
      checkNewPage(15);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...BLACK);
      doc.text(`${edu.degree} in ${edu.field}`, margin, y);

      const dateStr = `${formatDate(edu.startDate)} - ${edu.current ? 'Present' : formatDate(edu.endDate)}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...GRAY);
      doc.text(dateStr, pageW - margin, y, { align: 'right' });
      y += 5;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(edu.institution || '', margin, y);
      y += 7;
    });
  }

  // ── Skills ──
  if (data.skills.length > 0) {
    sectionTitle('Skills');
    const skillText = data.skills.map(s => `${s.name} (${s.level})`).join('   •   ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(skillText, contentW);
    checkNewPage(lines.length * 4.5);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 4;
  }

  // ── Languages ──
  if (data.languages.length > 0) {
    sectionTitle('Languages');
    const langText = data.languages.map(l => `${l.name} (${l.level})`).join('   •   ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(langText, contentW);
    checkNewPage(lines.length * 4.5);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 4;
  }

  // ── Certifications ──
  if (data.certificates.length > 0) {
    sectionTitle('Certifications');
    data.certificates.forEach((cert) => {
      checkNewPage(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...BLACK);
      doc.text(cert.name || '', margin, y);

      if (cert.date) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(...GRAY);
        doc.text(formatDate(cert.date), pageW - margin, y, { align: 'right' });
      }
      y += 5;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(...GRAY);
      doc.text(cert.issuer || '', margin, y);
      y += 6;
    });
  }

  const fileName = data.personalInfo.fullName
    ? `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`
    : 'Resume.pdf';

  doc.save(fileName);
}


export function generateModernPDF(data: ResumeData) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW  = doc.internal.pageSize.getWidth();
  const pageH  = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentW = pageW - margin * 2;
  let y = 0;

  const checkNewPage = (needed: number) => {
    if (y + needed > pageH - 15) {
      doc.addPage();
      y = 20;
    }
  };

  const sectionTitle = (title: string) => {
    checkNewPage(12);
    y += 5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...BLACK);
    doc.text(title, margin, y);
    y += 2;
    doc.setDrawColor(...LGRAY);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageW - margin, y);
    y += 6;
  };

  // ── Dark header ──
  doc.setFillColor(31, 41, 55); // gray-800
  doc.rect(0, 0, pageW, 45, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(data.personalInfo.fullName || 'Your Name', margin, 18);

  if (data.personalInfo.title) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(200, 200, 200);
    doc.text(data.personalInfo.title, margin, 25);
  }

  // Contact row in header
  const contacts = [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.location,
  ].filter(Boolean);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(180, 180, 180);
  doc.text(contacts.join('   |   '), margin, 38);

  y = 55;

  // ── Summary ──
  if (data.personalInfo.summary) {
    sectionTitle('Professional Summary');
    const text = stripHtml(data.personalInfo.summary);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(text, contentW);
    checkNewPage(lines.length * 4.5);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 2;
  }

  // ── Experience ──
  if (data.experience.length > 0) {
    sectionTitle('Work Experience');
    data.experience.forEach((exp) => {
      checkNewPage(20);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...BLACK);
      doc.text(exp.position || '', margin, y);

      const dateStr = `${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...GRAY);
      doc.text(dateStr, pageW - margin, y, { align: 'right' });
      y += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(`${exp.company}${exp.location ? `, ${exp.location}` : ''}`, margin, y);
      y += 5;

      if (exp.description) {
        const desc = stripHtml(exp.description);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...BLACK);
        const lines = doc.splitTextToSize(desc, contentW);
        checkNewPage(lines.length * 4.5);
        doc.text(lines, margin, y);
        y += lines.length * 4.5 + 3;
      }
      y += 2;
    });
  }

  // ── Education ──
  if (data.education.length > 0) {
    sectionTitle('Education');
    data.education.forEach((edu) => {
      checkNewPage(15);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...BLACK);
      doc.text(`${edu.degree} in ${edu.field}`, margin, y);

      const dateStr = `${formatDate(edu.startDate)} - ${edu.current ? 'Present' : formatDate(edu.endDate)}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...GRAY);
      doc.text(dateStr, pageW - margin, y, { align: 'right' });
      y += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(edu.institution || '', margin, y);
      y += 7;
    });
  }

  // ── Skills ──
  if (data.skills.length > 0) {
    sectionTitle('Skills');
    data.skills.forEach((skill) => {
      checkNewPage(7);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...BLACK);
      doc.text(`${skill.name}`, margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...GRAY);
      doc.text(`(${skill.level})`, margin + doc.getTextWidth(skill.name) + 2, y);
      y += 5;
    });
  }

  // ── Languages ──
  if (data.languages.length > 0) {
    sectionTitle('Languages');
    const langText = data.languages.map(l => `${l.name} (${l.level})`).join('   •   ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(langText, contentW);
    checkNewPage(lines.length * 4.5);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 4;
  }

  // ── Certifications ──
  if (data.certificates.length > 0) {
    sectionTitle('Certifications');
    data.certificates.forEach((cert) => {
      checkNewPage(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...BLACK);
      doc.text(cert.name || '', margin, y);
      if (cert.date) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(...GRAY);
        doc.text(formatDate(cert.date), pageW - margin, y, { align: 'right' });
      }
      y += 5;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(...GRAY);
      doc.text(cert.issuer || '', margin, y);
      y += 6;
    });
  }

  const fileName = data.personalInfo.fullName
    ? `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`
    : 'Resume.pdf';

  doc.save(fileName);
}


export function generateLatexPDF(data: ResumeData) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW  = doc.internal.pageSize.getWidth();
  const pageH  = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentW = pageW - margin * 2;
  let y = 20;

  const checkNewPage = (needed: number) => {
    if (y + needed > pageH - 15) {
      doc.addPage();
      y = 20;
    }
  };

  const sectionTitle = (title: string) => {
    checkNewPage(12);
    y += 4;
    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...BLACK);
    doc.text(title.toUpperCase(), margin, y);
    y += 2;
    doc.setDrawColor(...BLACK);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageW - margin, y);
    y += 5;
  };

  // ── Name ──
  doc.setFont('times', 'normal');
  doc.setFontSize(20);
  doc.setTextColor(...BLACK);
  doc.text(data.personalInfo.fullName || 'Your Name', pageW / 2, y, { align: 'center' });
  y += 7;

  // ── Contact ──
  const contacts = [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.location,
    data.personalInfo.linkedin,
    data.personalInfo.github,
  ].filter(Boolean).join('  |  ');

  doc.setFont('times', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...GRAY);
  doc.text(contacts, pageW / 2, y, { align: 'center' });
  y += 4;

  doc.setDrawColor(...BLACK);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageW - margin, y);
  y += 6;

  // ── Summary ──
  if (data.personalInfo.summary) {
    sectionTitle('Summary');
    const text = stripHtml(data.personalInfo.summary);
    doc.setFont('times', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(text, contentW);
    checkNewPage(lines.length * 5);
    doc.text(lines, margin, y, { align: 'justify' });
    y += lines.length * 5 + 2;
  }

  // ── Experience ──
  if (data.experience.length > 0) {
    sectionTitle('Experience');
    data.experience.forEach((exp) => {
      checkNewPage(20);

      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...BLACK);
      doc.text(exp.position || '', margin, y);

      const dateStr = `${formatDate(exp.startDate)} – ${exp.current ? 'Present' : formatDate(exp.endDate)}`;
      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(dateStr, pageW - margin, y, { align: 'right' });
      y += 5;

      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(`${exp.company}${exp.location ? `, ${exp.location}` : ''}`, margin, y);
      y += 5;

      if (exp.description) {
        const desc = stripHtml(exp.description);
        doc.setFont('times', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(...BLACK);
        const lines = doc.splitTextToSize(desc, contentW);
        checkNewPage(lines.length * 5);
        doc.text(lines, margin, y);
        y += lines.length * 5 + 3;
      }
      y += 2;
    });
  }

  // ── Education ──
  if (data.education.length > 0) {
    sectionTitle('Education');
    data.education.forEach((edu) => {
      checkNewPage(15);

      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...BLACK);
      doc.text(`${edu.degree} in ${edu.field}`, margin, y);

      const dateStr = `${formatDate(edu.startDate)} – ${edu.current ? 'Present' : formatDate(edu.endDate)}`;
      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(dateStr, pageW - margin, y, { align: 'right' });
      y += 5;

      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(edu.institution || '', margin, y);
      y += 7;
    });
  }

  // ── Skills ──
  if (data.skills.length > 0) {
    sectionTitle('Skills');
    const skillText = data.skills.map(s => `${s.name} (${s.level})`).join(',  ');
    doc.setFont('times', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(skillText, contentW);
    checkNewPage(lines.length * 5);
    doc.text(lines, margin, y);
    y += lines.length * 5 + 4;
  }

  // ── Languages ──
  if (data.languages.length > 0) {
    sectionTitle('Languages');
    const langText = data.languages.map(l => `${l.name} (${l.level})`).join(',  ');
    doc.setFont('times', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...BLACK);
    const lines = doc.splitTextToSize(langText, contentW);
    checkNewPage(lines.length * 5);
    doc.text(lines, margin, y);
    y += lines.length * 5 + 4;
  }

  // ── Certifications ──
  if (data.certificates.length > 0) {
    sectionTitle('Certifications');
    data.certificates.forEach((cert) => {
      checkNewPage(12);
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...BLACK);
      doc.text(cert.name || '', margin, y);
      if (cert.date) {
        doc.setFont('times', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(...GRAY);
        doc.text(formatDate(cert.date), pageW - margin, y, { align: 'right' });
      }
      y += 5;
      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...GRAY);
      doc.text(`— ${cert.issuer || ''}`, margin, y);
      y += 6;
    });
  }

  const fileName = data.personalInfo.fullName
    ? `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`
    : 'Resume.pdf';

  doc.save(fileName);
}