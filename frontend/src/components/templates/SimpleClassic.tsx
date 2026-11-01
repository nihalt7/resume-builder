import React from 'react';
import { IResumeData } from '@/types';

export const SimpleClassic: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-stone-900 p-8 font-serif text-[12.5px] leading-relaxed h-full">
      {/* Header */}
      <div className="text-center pb-4 mb-5 border-b border-stone-400">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          {personalInfo.fullName || 'Candidate Name'}
        </h1>
        {personalInfo.professionalTitle && (
          <p className="text-xs italic text-stone-700 mt-0.5">
            {personalInfo.professionalTitle}
          </p>
        )}
        <div className="text-xs text-stone-600 mt-2 space-x-2 font-sans">
          {[personalInfo.location, personalInfo.phone, personalInfo.email, personalInfo.linkedinUrl ? 'LinkedIn' : ''].filter(Boolean).join(' • ')}
        </div>
      </div>

      {/* Summary */}
      {professionalSummary?.summary && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-stone-300 pb-0.5 mb-1.5 font-sans">
            Professional Summary
          </h2>
          <p className="text-stone-800 leading-normal text-justify">
            {professionalSummary.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-stone-300 pb-0.5 mb-2 font-sans">
            Professional Experience
          </h2>
          <div className="space-y-3">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-stone-900 text-xs">
                  <span>{exp.jobTitle}, {exp.companyName}</span>
                  <span className="font-normal text-stone-500 font-sans">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                {exp.location && <div className="text-[11px] text-stone-500 italic mb-1">{exp.location}</div>}
                <ul className="list-disc list-outside ml-4 space-y-0.5 text-stone-800 text-xs">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                  {exp.achievements?.map((ach, idx) => (
                    <li key={`ach-${idx}`} className="font-semibold">
                      Key Achievement: {ach}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-stone-300 pb-0.5 mb-2 font-sans">
            Education
          </h2>
          <div className="space-y-1.5">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold">{edu.degree} in {edu.fieldOfStudy}</span> — {edu.institution}
                </div>
                <span className="text-stone-500 font-sans">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-stone-300 pb-0.5 mb-2 font-sans">
            Skills & Expertise
          </h2>
          <div className="space-y-1 text-xs font-sans">
            {skills.map((skill, idx) => (
              <div key={idx}>
                <span className="font-bold">{skill.category}: </span>
                <span className="text-stone-700">{skill.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

