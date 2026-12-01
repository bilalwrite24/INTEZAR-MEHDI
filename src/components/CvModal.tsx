import React, { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function buildPrintableCvHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Intezar Mehdi — Curriculum Vitae</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #202033; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; color: #202033; }
  h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; color: #7557F5; border-bottom: 1px solid #EDE8FF; padding-bottom: 4px; margin-top: 24px; }
  .subtitle { color: #4E4E6A; margin-top: 4px; font-size: 14px; }
  .contact { font-size: 13px; color: #4E4E6A; margin-top: 8px; }
  ul { padding-left: 18px; margin-top: 6px; }
  li { margin-bottom: 4px; font-size: 14px; }
  p { font-size: 14px; margin: 6px 0; }
</style>
</head>
<body>
  <h1>${PERSONAL_INFO.fullName}</h1>
  <div class="subtitle">Mathematics Student · Data Analyst · AI/ML Developer · Python Developer</div>
  <div class="contact">Email: ${PERSONAL_INFO.contact.email} | Mobile: ${PERSONAL_INFO.contact.mobile} | LinkedIn: ${PERSONAL_INFO.contact.linkedin}</div>

  <h2>Profile</h2>
  <p>${PERSONAL_INFO.heroIntro}</p>

  <h2>Education</h2>
  <p><strong>${PERSONAL_INFO.education.degree}</strong><br/>Department: ${PERSONAL_INFO.education.department}<br/>${PERSONAL_INFO.education.university}</p>

  <h2>Industrial Experience</h2>
  <p><strong>${PERSONAL_INFO.experience.role}</strong> — ${PERSONAL_INFO.experience.organization} (${PERSONAL_INFO.experience.company}, ${PERSONAL_INFO.experience.location})</p>
  <p>${PERSONAL_INFO.experience.description}</p>
  <p><strong>Exposure:</strong> ${PERSONAL_INFO.experience.exposures.join(' · ')}</p>

  <h2>Projects</h2>
  ${PROJECTS.map(
    (p) =>
      `<p><strong>${p.title}</strong> (${p.statusLabel}) — ${p.summary}<br/><em>Technologies:</em> ${p.technologies.join(', ')}</p>`
  ).join('\n  ')}

  <h2>Skills</h2>
  <ul>
    ${SKILL_CATEGORIES.map(
      (c) =>
        `<li><strong>${c.name}:</strong> ${c.items.map((i) => i.name).join(', ')}</li>`
    ).join('\n    ')}
  </ul>
</body>
</html>`;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadHtml = () => {
    const htmlContent = buildPrintableCvHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Intezar_Mehdi_CV.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202033]/50 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#E6E2F8] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#EDE8FF] bg-[#F8F7FC]">
          <div>
            <p className="text-xs font-medium text-[#7557F5]">Curriculum Vitae</p>
            <h3 id="cv-modal-title" className="font-display text-xl font-bold text-[#202033]">
              {PERSONAL_INFO.fullName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E2F8] bg-white text-[#202033] hover:bg-[#EDE8FF] hover:text-[#7557F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-[#4E4E6A]">
          <div className="pb-4 border-b border-[#EDE8FF]">
            <p className="font-semibold text-[#202033]">
              Mathematics Student · Data Analyst · AI/ML Developer · Python Developer
            </p>
            <p className="mt-1 text-xs text-[#5B5B76]">
              {PERSONAL_INFO.contact.email} · {PERSONAL_INFO.contact.mobile}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#7557F5]">Education</h4>
            <p className="mt-1 font-semibold text-[#202033]">{PERSONAL_INFO.education.degree}</p>
            <p>
              {PERSONAL_INFO.education.department} · {PERSONAL_INFO.education.university}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#7557F5]">
              Industrial Internship
            </h4>
            <p className="mt-1 font-semibold text-[#202033]">
              {PERSONAL_INFO.experience.role} — {PERSONAL_INFO.experience.organization}
            </p>
            <p className="text-xs text-[#5B5B76]">
              {PERSONAL_INFO.experience.company}, {PERSONAL_INFO.experience.location}
            </p>
            <p className="mt-1.5 leading-relaxed">{PERSONAL_INFO.experience.description}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#7557F5]">Projects</h4>
            <ul className="mt-1.5 space-y-2">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <span className="font-semibold text-[#202033]">{p.title}</span>{' '}
                  <span className="text-xs text-[#7557F5]">({p.statusLabel})</span>
                  <p className="text-xs text-[#4E4E6A] mt-0.5">{p.summary}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#7557F5]">Skills</h4>
            <div className="mt-1.5 space-y-1">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-[#202033]">{cat.name}:</span>{' '}
                  {cat.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#EDE8FF] bg-[#F8F7FC] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D8D2F2] bg-white px-4 py-2.5 text-sm font-medium text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7557F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6444EE] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV File</span>
          </button>
        </div>
      </div>
    </div>
  );
}
