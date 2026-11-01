import React from 'react';
import { IResumeData } from '@/types';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

export const CreativePro: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-stone-800 p-8 font-sans text-[12.5px] h-full flex gap-6">
      {/* Left Sidebar (35% width) */}
      <div className="w-[35%] bg-stone-50 -my-8 -ml-8 p-6 border-r border-stone-200 flex flex-col justify-between">
        <div>
          <div className="mb-6">
            <h1 className="text-xl font-black text-stone-900 leading-tight uppercase">
              {personalInfo.fullName || 'Candidate Name'}
            </h1>
            <p className="text-orange-600 font-bold text-xs mt-1">
              {personalInfo.professionalTitle}
            </p>
          </div>

          {/* Contact Details */}
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-orange-500 pb-1 mb-2.5">
              Contact
            </h2>
            <div className="space-y-2 text-xs text-stone-700">
              {personalInfo.email && <div className="break-all">{personalInfo.email}</div>}
              {personalInfo.phone && <div>{personalInfo.phone}</div>}
              {personalInfo.location && <div>{personalInfo.location}</div>}
              {personalInfo.linkedinUrl && <div className="text-orange-700 font-medium">LinkedIn Profile</div>}
              {personalInfo.portfolioUrl && <div className="text-orange-700 font-medium">Portfolio Showcase</div>}
            </div>
          </div>

          {/* Education */}
          {education && education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-orange-500 pb-1 mb-2.5">
                Education
              </h2>
              <div className="space-y-2 text-xs">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-stone-900">{edu.degree}</div>
                    <div className="text-stone-600">{edu.institution}</div>
                    <div className="text-[11px] text-orange-700 font-medium">{edu.endDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills List */}
          {skills && skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900 border-b border-orange-500 pb-1 mb-2.5">
                Skills
              </h2>
              <div className="space-y-2 text-xs">
                {skills.map((s, idx) => (
                  <div key={idx}>
                    <div className="font-bold text-stone-800 text-[11px] uppercase">{s.category}</div>
                    <div className="text-stone-600 mt-0.5">{s.items.join(', ')}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column (65% width) */}
      <div className="w-[65%] pt-1">
        {/* Profile */}
        {professionalSummary?.summary && (
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-700 border-b border-stone-200 pb-1 mb-2">
              Creative Profile
            </h2>
            <p className="text-stone-700 leading-normal text-justify">
              {professionalSummary.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {workExperience && workExperience.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-700 border-b border-stone-200 pb-1 mb-3">
              Work Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline font-bold text-stone-900 text-xs">
                    <span>{exp.jobTitle}</span>
                    <span className="text-stone-500 font-normal">{exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-orange-600 text-xs font-semibold mb-1">
                    {exp.companyName}{exp.location ? ` • ${exp.location}` : ''}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-stone-700 text-xs">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                    {exp.achievements?.map((ach, idx) => (
                      <li key={`ach-${idx}`} className="text-stone-950 font-medium">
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
          <div className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-700 border-b border-stone-200 pb-1 mb-2">
              Featured Work
            </h2>
            <div className="space-y-2.5">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="font-bold text-stone-900">{proj.name}</div>
                  {proj.description && <p className="text-stone-600 mt-0.5">{proj.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

