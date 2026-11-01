import React from 'react';
import { IResumeData } from '@/types';

export const Executive: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications, awards } = resume;

  return (
    <div className="bg-white text-stone-900 p-9 font-serif leading-relaxed text-[13px] h-full">
      {/* Header */}
      <div className="text-center pb-5 mb-5 border-b-2 border-stone-800">
        <h1 className="text-3xl font-normal tracking-wide text-stone-950 uppercase font-serif">
          {personalInfo.fullName || 'Candidate Name'}
        </h1>
        {personalInfo.professionalTitle && (
          <p className="text-xs font-sans uppercase tracking-widest text-red-900 font-bold mt-1.5">
            {personalInfo.professionalTitle}
          </p>
        )}
        <div className="font-sans text-xs text-stone-600 mt-2 space-x-3">
          {[
            personalInfo.location,
            personalInfo.phone,
            personalInfo.email,
            personalInfo.linkedinUrl ? 'LinkedIn' : '',
            personalInfo.portfolioUrl ? 'Portfolio' : '',
          ].filter(Boolean).join('  •  ')}
        </div>
      </div>

      {/* Executive Summary */}
      {professionalSummary?.summary && (
        <div className="mb-5">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-red-900 border-b border-stone-300 pb-1 mb-2">
            Executive Profile
          </h2>
          <p className="text-stone-800 leading-relaxed text-justify italic">
            "{professionalSummary.summary}"
          </p>
        </div>
      )}

      {/* Leadership Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-red-900 border-b border-stone-300 pb-1 mb-3">
            Career Experience & Leadership
          </h2>
          <div className="space-y-4">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-stone-950 text-sm">
                  <span>{exp.jobTitle}</span>
                  <span className="font-sans font-normal text-xs text-stone-500">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="font-sans text-red-950 font-semibold text-xs mb-1">
                  {exp.companyName}{exp.location ? ` | ${exp.location}` : ''}
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1 text-stone-800 text-xs font-sans">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                  {exp.achievements?.map((ach, idx) => (
                    <li key={`ach-${idx}`} className="font-semibold text-stone-900">
                      ★ Strategic Milestone: {ach}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education & Board Positions */}
      {education && education.length > 0 && (
        <div className="mb-5">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-red-900 border-b border-stone-300 pb-1 mb-2">
            Academic Background
          </h2>
          <div className="space-y-2 font-sans">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-stone-950">{edu.degree}</span>
                  {edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  <div className="text-stone-600">{edu.institution} {edu.grade ? `| Honors: ${edu.grade}` : ''}</div>
                </div>
                <span className="text-stone-500 font-medium">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Core Competencies */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-red-900 border-b border-stone-300 pb-1 mb-2">
            Executive Competencies
          </h2>
          <div className="space-y-1 font-sans text-xs">
            {skills.map((skill, idx) => (
              <div key={idx}>
                <span className="font-bold text-stone-900">{skill.category}: </span>
                <span className="text-stone-600">{skill.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

