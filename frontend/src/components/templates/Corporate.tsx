import React from 'react';
import { IResumeData } from '@/types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export const Corporate: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-slate-800 p-8 font-sans text-[12.5px] h-full">
      {/* Header with Teal Accent */}
      <div className="bg-slate-900 text-white p-6 -mx-8 -mt-8 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white uppercase">
            {personalInfo.fullName || 'Candidate Name'}
          </h1>
          <p className="text-teal-400 font-medium text-sm mt-0.5">
            {personalInfo.professionalTitle || 'Executive Professional'}
          </p>
        </div>
        <div className="text-right text-xs space-y-1 text-slate-300">
          {personalInfo.email && <div className="flex items-center justify-end gap-1"><Mail className="w-3 h-3 text-teal-400" />{personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center justify-end gap-1"><Phone className="w-3 h-3 text-teal-400" />{personalInfo.phone}</div>}
          {personalInfo.location && <div className="flex items-center justify-end gap-1"><MapPin className="w-3 h-3 text-teal-400" />{personalInfo.location}</div>}
        </div>
      </div>

      {/* Summary */}
      {professionalSummary?.summary && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-l-4 border-teal-600 pl-2 mb-2">
            Executive Summary
          </h2>
          <p className="text-slate-700 leading-normal text-justify">
            {professionalSummary.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-l-4 border-teal-600 pl-2 mb-3">
            Professional Experience
          </h2>
          <div className="space-y-4">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-slate-900 text-sm">
                  <span>{exp.jobTitle}</span>
                  <span className="text-xs text-slate-500 font-normal">
                    {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="text-teal-700 font-semibold text-xs mb-1">
                  {exp.companyName}{exp.location ? ` | ${exp.location}` : ''}
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                  {exp.achievements?.map((ach, idx) => (
                    <li key={`ach-${idx}`} className="text-slate-900 font-medium">
                      ★ {ach}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2-Column layout for Education & Skills */}
      <div className="grid grid-cols-2 gap-6 mb-5">
        {/* Education */}
        {education && education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-l-4 border-teal-600 pl-2 mb-2">
              Education
            </h2>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-600">{edu.institution}</div>
                  <div className="text-[11px] text-teal-700 font-medium">{edu.endDate} {edu.grade ? `| Grade: ${edu.grade}` : ''}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-l-4 border-teal-600 pl-2 mb-2">
              Core Competencies
            </h2>
            <div className="space-y-2 text-xs">
              {skills.map((skill, idx) => (
                <div key={idx}>
                  <span className="font-bold text-slate-900">{skill.category}: </span>
                  <span className="text-slate-600">{skill.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-l-4 border-teal-600 pl-2 mb-2">
            Notable Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <span className="font-bold text-slate-900">{proj.name}</span>
                {proj.technologies && <span className="text-teal-700 text-[11px] ml-2">[{proj.technologies.join(', ')}]</span>}
                {proj.description && <p className="text-slate-600 mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

