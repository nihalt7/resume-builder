import React from 'react';
import { IResumeData } from '@/types';
import { Terminal, Github, Globe, Mail, Phone } from 'lucide-react';

export const TechDeveloper: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-slate-900 p-8 font-sans text-[12.5px] h-full">
      {/* Header with Dev Terminal Vibe */}
      <div className="border-b-2 border-emerald-500 pb-4 mb-5">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-950 font-mono">
              {personalInfo.fullName || 'Candidate Name'}
            </h1>
            <p className="text-emerald-700 font-semibold text-xs mt-0.5 font-mono">
              $&gt; {personalInfo.professionalTitle || 'Software Engineer'}
            </p>
          </div>
          <div className="text-right text-xs space-y-1 font-mono text-slate-600">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.githubUrl && <div className="text-emerald-700 font-bold">{personalInfo.githubUrl.replace('https://', '')}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </div>
      </div>

      {/* Tech Stack Summary */}
      {skills && skills.length > 0 && (
        <div className="mb-5 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-emerald-800 uppercase mb-2">
            <Terminal className="w-3.5 h-3.5 text-emerald-600" />
            <span>Tech Stack & Tools</span>
          </div>
          <div className="space-y-1 text-xs">
            {skills.map((skill, idx) => (
              <div key={idx} className="flex flex-wrap items-baseline gap-1">
                <span className="font-bold text-slate-800 font-mono text-[11px]">{skill.category}:</span>
                <span className="text-slate-700">{skill.items.join(' • ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      {professionalSummary?.summary && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2 font-mono">
            // Bio & Engineering Focus
          </h2>
          <p className="text-slate-700 leading-normal text-justify">
            {professionalSummary.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-3 font-mono">
            // Work Experience
          </h2>
          <div className="space-y-3.5">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-slate-950 text-sm">
                  <span>{exp.jobTitle} @ {exp.companyName}</span>
                  <span className="text-xs text-slate-500 font-mono">
                    {exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-slate-700 text-xs">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                  {exp.achievements?.map((ach, idx) => (
                    <li key={`ach-${idx}`} className="text-emerald-900 font-medium">
                      ★ {ach}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2 font-mono">
            // Open Source & Key Projects
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs border-l-2 border-emerald-500 pl-2.5">
                <div className="font-bold text-slate-900 flex justify-between items-center">
                  <span>{proj.name}</span>
                  {proj.technologies && (
                    <span className="text-[11px] text-emerald-700 font-mono">
                      [{proj.technologies.join(', ')}]
                    </span>
                  )}
                </div>
                {proj.description && <p className="text-slate-600 mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2 font-mono">
            // Education & Credentials
          </h2>
          <div className="space-y-1 text-xs">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between">
                <span><span className="font-bold">{edu.degree}</span> in {edu.fieldOfStudy} — {edu.institution}</span>
                <span className="text-slate-500 font-mono">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

