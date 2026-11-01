export interface IUser {
  _id: string;
  name: string;
  email: string;
  passwordHash?: string;
  role: 'user' | 'admin';
  isEmailVerified: boolean;
  avatar?: string;
  googleId?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  credits: number;
  createdAt: Date;
  updatedAt: Date;
}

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
  grade?: string; // CGPA or percentage
  location?: string;
}

export interface ISkillGroup {
  category: string; // e.g., "Technical", "Soft Skills", "Tools & Frameworks"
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

export type TemplateId =
  | 'modern-professional'
  | 'minimal-ats'
  | 'corporate'
  | 'executive'
  | 'tech-developer'
  | 'fresh-graduate'
  | 'creative-pro'
  | 'simple-classic';

export interface IResumeData {
  title: string;
  templateId: TemplateId;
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
  customSections?: {
    title: string;
    items: string[];
  }[];
}

export interface IResumeDoc extends IResumeData {
  _id: string;
  userId: any;
  isBaseResume: boolean;
  isPurchased?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IResumeVersion {
  _id: string;
  resumeId: any;
  userId: any;
  versionName: string;
  targetJobTitle: string;
  targetCompany: string;
  jobDescriptionText?: string;
  resumeSnapshot: IResumeData;
  atsScore?: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  coverLetterId?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface IJobDescription {
  _id: string;
  userId: any;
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
  createdAt: Date;
  updatedAt: Date;
}

export interface IATSReport {
  _id: string;
  userId: any;
  resumeId: any;
  jobDescriptionId?: any;
  overallScore: number; // 0 - 100
  breakdown: {
    keywordMatchScore: number;   // 0 - 40
    skillsMatchScore: number;    // 0 - 25
    experienceScore: number;     // 0 - 15
    educationScore: number;      // 0 - 10
    roleAlignmentScore: number;  // 0 - 10
  };
  matchedKeywords: string[];
  missingKeywords: string[];
  partiallyMatchedKeywords: string[];
  skillsGaps: string[];
  improvementSuggestions: string[];
  createdAt: Date;
}

export interface ICoverLetter {
  _id: string;
  userId: any;
  resumeId: any;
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
  tone?: 'professional' | 'enthusiastic' | 'concise' | 'confident';
  createdAt: Date;
  updatedAt: Date;
}

export interface IResumePurchase {
  _id: string;
  userId: any;
  resumeId: any;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  amount: number; // 900 paise = ₹9.00
  currency: string; // 'INR'
  paymentStatus: 'pending' | 'paid' | 'failed';
  unlockedFormats: ('pdf' | 'docx')[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IPaymentRecord {
  _id: string;
  userId: any;
  resumeId: any;
  amount: number;
  currency: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  signature?: string;
  status: 'created' | 'authorized' | 'captured' | 'refunded' | 'failed';
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAIUsageLog {
  _id: string;
  userId: any;
  feature: 'parse' | 'tailor' | 'ats' | 'refine' | 'cover_letter';
  tokensUsed?: number;
  aiModel: string;
  success: boolean;
  createdAt: Date;
}
