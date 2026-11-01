import React from 'react';
import { IResumeData } from '@/types';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const ModernProfessional: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications, awards } = resume;

  return (
    <div className="bg-white text-slate-800 p-8 font-sans leading-relaxed text-[13px] h-full shadow-sm">
      {/* Header */}
      <div className="border-b-2 border-indigo-600 pb-5 mb-5 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 uppercase">
          {personalInfo.fullName || 'Candidate Name'}
        </h1>
        {personalInfo.professionalTitle && (
          <p className="text-sm font-semibold text-indigo-600 mt-1 uppercase tracking-wider">
            {personalInfo.professionalTitle}
          </p>
        )}

        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-slate-600 text-xs mt-3">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-indigo-500" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-indigo-500" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-indigo-500" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.linkedinUrl && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5 text-indigo-500" />
              LinkedIn
            </span>
          )}
          {personalInfo.githubUrl && (
            <span className="flex items-center gap-1">
              <Github className="w-3.5 h-3.5 text-indigo-500" />
              GitHub
            </span>
          )}
          {personalInfo.portfolioUrl && (
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-indigo-500" />
              Portfolio
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {professionalSummary?.summary && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-slate-700 leading-normal text-justify">
            {professionalSummary.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1 mb-3">
            Work Experience
          </h2>
          <div className="space-y-4">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900 text-sm">{exp.jobTitle}</span>
                  <span className="text-xs text-slate-500 font-medium">
                    {exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="text-indigo-600 font-semibold text-xs mb-1.5">
                  {exp.companyName}{exp.location ? ` • ${exp.location}` : ''}
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                  {exp.achievements?.map((ach, idx) => (
                    <li key={`ach-${idx}`} className="text-indigo-900 font-medium">
                      ★ Key Achievement: {ach}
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
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1 mb-2">
            Education
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  {edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  <div className="text-xs text-slate-600">{edu.institution} {edu.grade ? `| Grade: ${edu.grade}` : ''}</div>
                </div>
                <span className="text-xs text-slate-500 font-medium">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1 mb-2">
            Key Competencies & Skills
          </h2>
          <div className="space-y-1.5">
            {skills.map((skill, idx) => (
              <div key={idx} className="text-xs">
                <span className="font-bold text-slate-800">{skill.category}: </span>
                <span className="text-slate-600">{skill.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1 mb-2">
            Featured Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="font-bold text-slate-900 flex items-center justify-between">
                  <span>{proj.name}</span>
                  {proj.technologies && (
                    <span className="text-[11px] font-normal text-indigo-600">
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

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 border-b border-slate-200 pb-1 mb-2">
            Certifications
          </h2>
          <div className="text-xs space-y-1">
            {certifications.map((cert) => (
              <div key={cert.id} className="text-slate-700">
                <span className="font-semibold text-slate-900">{cert.name}</span> — {cert.issuingOrganization} ({cert.issueDate})
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

