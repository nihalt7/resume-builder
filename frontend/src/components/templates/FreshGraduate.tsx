import React from 'react';
import { IResumeData } from '@/types';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export const FreshGraduate: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills, projects, certifications, awards } = resume;

  return (
    <div className="bg-white text-slate-800 p-8 font-sans text-[12.5px] h-full">
      {/* Header */}
      <div className="text-center pb-5 mb-5 border-b border-violet-200">
        <h1 className="text-3xl font-extrabold text-violet-950 uppercase tracking-tight">
          {personalInfo.fullName || 'Candidate Name'}
        </h1>
        <p className="text-xs font-semibold text-violet-700 uppercase tracking-wider mt-1">
          {personalInfo.professionalTitle || 'Graduate Trainee / Entry Level Professional'}
        </p>
        <div className="text-xs text-slate-600 mt-2 space-x-2">
          {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedinUrl ? 'LinkedIn' : '', personalInfo.githubUrl ? 'GitHub' : ''].filter(Boolean).join('  |  ')}
        </div>
      </div>

      {/* Summary */}
      {professionalSummary?.summary && (
        <div className="mb-5 bg-violet-50/60 p-3.5 rounded border border-violet-100">
          <h2 className="text-xs font-bold uppercase tracking-wider text-violet-900 mb-1">
            Career Objective
          </h2>
          <p className="text-slate-700 leading-normal text-justify">
            {professionalSummary.summary}
          </p>
        </div>
      )}

      {/* Education First for fresh graduates */}
      {education && education.length > 0 && (
        <div className="mb-5">
          <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-900 border-b-2 border-violet-600 pb-1 mb-2.5">
            <GraduationCap className="w-4 h-4 text-violet-600" />
            Education & Academic Credentials
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <div className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</div>
                  <div className="text-slate-600">{edu.institution} {edu.grade ? `— Overall Score: ${edu.grade}` : ''}</div>
                </div>
                <span className="text-violet-700 font-semibold">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-5">
          <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-900 border-b-2 border-violet-600 pb-1 mb-2.5">
            <BookOpen className="w-4 h-4 text-violet-600" />
            Academic & Capstone Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="font-bold text-slate-900 flex justify-between">
                  <span>{proj.name}</span>
                  {proj.technologies && <span className="text-violet-600 font-normal">[{proj.technologies.join(', ')}]</span>}
                </div>
                {proj.description && <p className="text-slate-700 mt-1">{proj.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Internships / Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-violet-900 border-b-2 border-violet-600 pb-1 mb-2.5">
            Internship & Practical Experience
          </h2>
          <div className="space-y-3">
            {workExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-slate-900 text-xs">
                  <span>{exp.jobTitle} — {exp.companyName}</span>
                  <span className="text-slate-500 font-normal">{exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-slate-700 text-xs">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-violet-900 border-b-2 border-violet-600 pb-1 mb-2">
            Technical & Soft Skills
          </h2>
          <div className="space-y-1 text-xs">
            {skills.map((s, idx) => (
              <div key={idx}>
                <span className="font-bold text-slate-800">{s.category}: </span>
                <span className="text-slate-600">{s.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

