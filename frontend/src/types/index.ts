export interface IUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  credits: number;
  avatar?: string;
}

export type TemplateId =
  | 'modern-professional'
  | 'minimal-ats'
  | 'corporate'
  | 'executive'
  | 'tech-developer'
  | 'fresh-graduate'
  | 'creative-pro'
  | 'simple-classic';

export interface IPersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  githubUrl?: string;
}

export interface IWorkExperience {
  id: string;
  companyName: string;
  jobTitle: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  responsibilities: string[];
  achievements?: string[];
}

export interface IEducation {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate?: string;
  endDate: string;
  grade?: string;
  location?: string;
}

export interface ISkillGroup {
  category: string;
  items: string[];
}

export interface IProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
}

export interface ICertification {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  credentialUrl?: string;
}

export interface ILanguage {
  language: string;
  proficiency: 'Elementary' | 'Limited Working' | 'Professional' | 'Full Professional' | 'Native';
}

export interface IAward {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface IVolunteer {
  id: string;
  role: string;
  organization: string;
  duration: string;
  description?: string;
}

export interface IResumeData {
  _id?: string;
  userId?: string;
  title: string;
  templateId: TemplateId;
  isBaseResume?: boolean;
  isPurchased?: boolean;
  personalInfo: IPersonalInfo;
  professionalSummary: {
    headline: string;
    summary: string;
    objective?: string;
  };
  workExperience: IWorkExperience[];
  education: IEducation[];
  skills: ISkillGroup[];
  projects: IProject[];
  certifications: ICertification[];
  languages: ILanguage[];
  awards: IAward[];
  volunteer: IVolunteer[];
  sectionOrder: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IATSReport {
  _id: string;
  resumeId: string;
  overallScore: number;
  breakdown: {
    keywordMatchScore: number;
    skillsMatchScore: number;
    experienceScore: number;
    educationScore: number;
    roleAlignmentScore: number;
  };
  matchedKeywords: string[];
  missingKeywords: string[];
  partiallyMatchedKeywords: string[];
  skillsGaps: string[];
  improvementSuggestions: string[];
  createdAt: string;
}

export interface IJobDescription {
  _id: string;
  title: string;
  company: string;
  rawText: string;
  requiredExperience: string;
  requiredQualifications: string[];
  preferredQualifications: string[];
  technicalSkills: string[];
  softSkills: string[];
  responsibilities: string[];
  importantKeywords: string[];
  createdAt: string;
}

export interface ICoverLetter {
  _id: string;
  jobTitle: string;
  companyName: string;
  recipientName?: string;
  content: {
    introduction: string;
    relevantExperience: string;
    skillsAlignment: string;
    relevantAchievements: string;
    closing: string;
    fullLetterText: string;
  };
  tone?: string;
  createdAt: string;
}

export interface IResumePurchase {
  _id: string;
  resumeId: {
    _id: string;
    title: string;
    templateId: string;
  } | string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  amount: number;
  currency: string;
  paymentStatus: string;
  unlockedFormats: string[];
  createdAt: string;
}

