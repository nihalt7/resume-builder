import React from 'react';
import { IResumeData } from '@/types';

export const MinimalATS: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-black p-8 font-sans leading-relaxed text-[12px] h-full">
      {/* Header */}
      <div className="text-center border-b border-black pb-4 mb-4">
        <h1 className="text-2xl font-bold tracking-normal uppercase text-black">
          {personalInfo.fullName || 'Candidate Name'}
        </h1>
        {personalInfo.professionalTitle && (
          <p className="text-sm font-semibold text-neutral-800 mt-0.5">
            {personalInfo.professionalTitle}
          </p>
        )}
        <p className="text-xs text-neutral-700 mt-1.5 space-x-2">
          {[
            personalInfo.location,
            personalInfo.phone,
            personalInfo.email,
            personalInfo.linkedinUrl,
            personalInfo.githubUrl,
          ].filter(Boolean).join('  |  ')}
        </p>
      </div>

      {/* Summary */}
      {professionalSummary?.summary && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-0.5 mb-1.5">
            Professional Summary
          </h2>
          <p className="text-neutral-800 leading-normal text-justify">
            {professionalSummary.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-0.5 mb-2">
            Work Experience
          </h2>
          <div className="space-y-3">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-black">
                  <span>{exp.jobTitle} — {exp.companyName}</span>
                  <span className="font-normal text-xs text-neutral-600">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                {exp.location && (
                  <div className="text-xs text-neutral-600 italic mb-1">{exp.location}</div>
                )}
                <ul className="list-disc list-outside ml-4 space-y-0.5 text-neutral-800 text-xs">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                  {exp.achievements?.map((ach, idx) => (
                    <li key={`ach-${idx}`} className="font-semibold">
                      Key Result: {ach}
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
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-0.5 mb-2">
            Education
          </h2>
          <div className="space-y-1.5">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold">{edu.degree}</span>
                  {edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''} — {edu.institution}
                  {edu.grade ? ` (Grade: ${edu.grade})` : ''}
                </div>
                <span className="text-xs text-neutral-600">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-0.5 mb-2">
            Skills & Competencies
          </h2>
          <div className="space-y-1">
            {skills.map((skill, idx) => (
              <div key={idx} className="text-xs">
                <span className="font-bold text-black">{skill.category}: </span>
                <span className="text-neutral-800">{skill.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-0.5 mb-2">
            Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="font-bold flex justify-between">
                  <span>{proj.name}</span>
                  {proj.technologies && (
                    <span className="font-normal text-neutral-600">[{proj.technologies.join(', ')}]</span>
                  )}
                </div>
                {proj.description && <p className="text-neutral-800 mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-400 pb-0.5 mb-1.5">
            Certifications
          </h2>
          <div className="text-xs space-y-0.5">
            {certifications.map((cert) => (
              <div key={cert.id}>
                <span className="font-semibold">{cert.name}</span> — {cert.issuingOrganization} ({cert.issueDate})
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

