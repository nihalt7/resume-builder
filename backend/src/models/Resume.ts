import mongoose, { Document, Schema } from 'mongoose';
import { IResumeDoc } from '../types/index.js';

export interface IResumeModel extends Omit<IResumeDoc, '_id'>, Document {}

const WorkExperienceSchema = new Schema(
  {
    id: { type: String, required: true },
    companyName: { type: String, required: true },
    jobTitle: { type: String, required: true },
    location: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    isCurrent: { type: Boolean, default: false },
    responsibilities: [{ type: String }],
    achievements: [{ type: String }],
  },
  { _id: false }
);

const EducationSchema = new Schema(
  {
    id: { type: String, required: true },
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    fieldOfStudy: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    grade: { type: String, default: '' },
    location: { type: String, default: '' },
  },
  { _id: false }
);

const SkillGroupSchema = new Schema(
  {
    category: { type: String, required: true },
    items: [{ type: String }],
  },
  { _id: false }
);

const ProjectSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    technologies: [{ type: String }],
    projectUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
  },
  { _id: false }
);

const CertificationSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    issuingOrganization: { type: String, required: true },
    issueDate: { type: String, default: '' },
    credentialUrl: { type: String, default: '' },
  },
  { _id: false }
);

const LanguageSchema = new Schema(
  {
    language: { type: String, required: true },
    proficiency: {
      type: String,
      enum: ['Elementary', 'Limited Working', 'Professional', 'Full Professional', 'Native'],
      default: 'Professional',
    },
  },
  { _id: false }
);

const AwardSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    date: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const VolunteerSchema = new Schema(
  {
    id: { type: String, required: true },
    role: { type: String, required: true },
    organization: { type: String, required: true },
    duration: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const ResumeSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, default: 'Untitled Resume' },
    templateId: {
      type: String,
      enum: [
        'modern-professional',
        'minimal-ats',
        'corporate',
        'executive',
        'tech-developer',
        'fresh-graduate',
        'creative-pro',
        'simple-classic',
      ],
      default: 'modern-professional',
    },
    isBaseResume: { type: Boolean, default: true },
    personalInfo: {
      fullName: { type: String, default: '' },
      professionalTitle: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      linkedinUrl: { type: String, default: '' },
      portfolioUrl: { type: String, default: '' },
      githubUrl: { type: String, default: '' },
    },
    professionalSummary: {
      headline: { type: String, default: '' },
      summary: { type: String, default: '' },
      objective: { type: String, default: '' },
    },
    workExperience: [WorkExperienceSchema],
    education: [EducationSchema],
    skills: [SkillGroupSchema],
    projects: [ProjectSchema],
    certifications: [CertificationSchema],
    languages: [LanguageSchema],
    awards: [AwardSchema],
    volunteer: [VolunteerSchema],
    sectionOrder: {
      type: [String],
      default: [
        'personalInfo',
        'professionalSummary',
        'workExperience',
        'education',
        'skills',
        'projects',
        'certifications',
        'languages',
        'awards',
        'volunteer',
      ],
    },
    customSections: [
      {
        title: { type: String },
        items: [{ type: String }],
      },
    ],
  },
  { timestamps: true }
);

export const Resume = mongoose.model<any>('Resume', ResumeSchema);
