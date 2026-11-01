import { create } from 'zustand';
import { IResumeData, TemplateId, IPersonalInfo, IWorkExperience, IEducation, ISkillGroup, IProject, ICertification } from '../types';
import { api } from '../services/api';

const DEFAULT_RESUME: IResumeData = {
  title: 'Untitled Resume',
  templateId: 'modern-professional',
  personalInfo: {
    fullName: 'Jane Doe',
    professionalTitle: 'Full Stack Developer',
    email: 'jane.doe@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    linkedinUrl: 'https://linkedin.com/in/janedoe',
    githubUrl: 'https://github.com/janedoe',
    portfolioUrl: 'https://janedoe.dev',
  },
  professionalSummary: {
    headline: 'Full Stack Developer with 4+ years building high-impact web applications',
    summary: 'Versatile Full Stack Developer experienced in TypeScript, React, Next.js, and Node.js. Passionate about software architecture, performance optimization, and creating intuitive user experiences. Proven track record leading features from ideation to production deployment.',
    objective: 'Seeking a Senior Engineering role to architect modern cloud applications.',
  },
  workExperience: [
    {
      id: 'exp_1',
      companyName: 'Tech Innovations Corp',
      jobTitle: 'Senior Frontend Developer',
      location: 'Bengaluru, India',
      startDate: '2022-03',
      endDate: 'Present',
      isCurrent: true,
      responsibilities: [
        'Architected and delivered client-facing analytics dashboards serving 60k+ active weekly users.',
        'Spearheaded state management modernization, reducing unnecessary re-renders by 42%.',
        'Authored robust end-to-end test suites improving core checkout reliability.'
      ],
      achievements: [
        'Recognized with quarterly engineering excellence award for delivering major checkout overhaul ahead of schedule.'
      ],
    },
    {
      id: 'exp_2',
      companyName: 'Apex Software Labs',
      jobTitle: 'Software Engineer',
      location: 'Remote',
      startDate: '2020-07',
      endDate: '2022-02',
      isCurrent: false,
      responsibilities: [
        'Engineered responsive web applications using React, TypeScript, and Tailwind CSS.',
        'Built secure RESTful microservices with Node.js and MongoDB Atlas with automated CI/CD.'
      ],
      achievements: [
        'Optimized database indexes and reduced query latencies across high-volume reporting endpoints.'
      ],
    }
  ],
  education: [
    {
      id: 'edu_1',
      institution: 'National Institute of Technology',
      degree: 'Bachelor of Technology',
      fieldOfStudy: 'Computer Science & Engineering',
      startDate: '2016-08',
      endDate: '2020-05',
      grade: '8.8 CGPA',
      location: 'India',
    }
  ],
  skills: [
    {
      category: 'Technical Skills',
      items: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas', 'Tailwind CSS', 'Docker', 'AWS', 'RESTful APIs', 'Git'],
    },
    {
      category: 'Soft Skills',
      items: ['Problem Solving', 'Team Leadership', 'Agile / Scrum', 'Effective Communication'],
    }
  ],
  projects: [
    {
      id: 'proj_1',
      name: 'OmniFlow — Agile Project Workspace',
      description: 'Collaborative task management tool with real-time updates, kanban drag-and-drop, and automated progress analytics.',
      technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
      projectUrl: 'https://omniflow-demo.app',
      githubUrl: 'https://github.com/janedoe/omniflow',
    }
  ],
  certifications: [
    {
      id: 'cert_1',
      name: 'AWS Certified Solutions Architect',
      issuingOrganization: 'Amazon Web Services',
      issueDate: '2023-09',
      credentialUrl: 'https://aws.amazon.com/verification',
    }
  ],
  languages: [
    { language: 'English', proficiency: 'Full Professional' },
    { language: 'Hindi', proficiency: 'Native' },
  ],
  awards: [
    {
      id: 'awd_1',
      title: 'Best Innovation Award',
      issuer: 'Tech Innovations Corp',
      date: '2023',
      description: 'Awarded for architecting automated customer onboarding system.',
    }
  ],
  volunteer: [],
  sectionOrder: [
    'personalInfo',
    'professionalSummary',
    'workExperience',
    'education',
    'skills',
    'projects',
    'certifications',
    'languages',
    'awards'
  ],
};

interface ResumeState {
  resume: IResumeData;
  isSaving: boolean;
  lastSaved: Date | null;
  zoom: number;
  activeSection: string;
  isPaymentModalOpen: boolean;
  selectedTemplate: TemplateId;

  setResume: (resume: IResumeData) => void;
  resetToDefault: () => void;
  setZoom: (zoom: number) => void;
  setActiveSection: (sec: string) => void;
  setTemplate: (tpl: TemplateId) => void;
  setPaymentModalOpen: (open: boolean) => void;

  updateTitle: (title: string) => void;
  updatePersonalInfo: (info: Partial<IPersonalInfo>) => void;
  updateSummary: (summary: { headline: string; summary: string; objective?: string }) => void;
  updateExperience: (exp: IWorkExperience[]) => void;
  updateEducation: (edu: IEducation[]) => void;
  updateSkills: (skills: ISkillGroup[]) => void;
  updateProjects: (projects: IProject[]) => void;
  updateCertifications: (certs: ICertification[]) => void;
  updateSectionOrder: (order: string[]) => void;

  saveResume: () => Promise<void>;
  loadResume: (id: string) => Promise<void>;
}

export const useResumeStore = create<ResumeState>((set, get) => ({
  resume: DEFAULT_RESUME,
  isSaving: false,
  lastSaved: null,
  zoom: 100,
  activeSection: 'personalInfo',
  isPaymentModalOpen: false,
  selectedTemplate: 'modern-professional',

  setResume: (resume) => set({ resume, selectedTemplate: resume.templateId || 'modern-professional' }),
  resetToDefault: () => set({ resume: DEFAULT_RESUME }),
  setZoom: (zoom) => set({ zoom }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setTemplate: (selectedTemplate) => {
    set((state) => ({
      selectedTemplate,
      resume: { ...state.resume, templateId: selectedTemplate },
    }));
    get().saveResume();
  },
  setPaymentModalOpen: (isPaymentModalOpen) => set({ isPaymentModalOpen }),

  updateTitle: (title) => {
    set((state) => ({ resume: { ...state.resume, title } }));
    get().saveResume();
  },

  updatePersonalInfo: (info) => {
    set((state) => ({
      resume: {
        ...state.resume,
        personalInfo: { ...state.resume.personalInfo, ...info },
      },
    }));
    get().saveResume();
  },

  updateSummary: (professionalSummary) => {
    set((state) => ({
      resume: {
        ...state.resume,
        professionalSummary,
      },
    }));
    get().saveResume();
  },

  updateExperience: (workExperience) => {
    set((state) => ({
      resume: {
        ...state.resume,
        workExperience,
      },
    }));
    get().saveResume();
  },

  updateEducation: (education) => {
    set((state) => ({
      resume: {
        ...state.resume,
        education,
      },
    }));
    get().saveResume();
  },

  updateSkills: (skills) => {
    set((state) => ({
      resume: {
        ...state.resume,
        skills,
      },
    }));
    get().saveResume();
  },

  updateProjects: (projects) => {
    set((state) => ({
      resume: {
        ...state.resume,
        projects,
      },
    }));
    get().saveResume();
  },

  updateCertifications: (certifications) => {
    set((state) => ({
      resume: {
        ...state.resume,
        certifications,
      },
    }));
    get().saveResume();
  },

  updateSectionOrder: (sectionOrder) => {
    set((state) => ({
      resume: {
        ...state.resume,
        sectionOrder,
      },
    }));
    get().saveResume();
  },

  saveResume: async () => {
    const { resume } = get();
    if (!resume._id) return;
    try {
      set({ isSaving: true });
      await api.put(`/resumes/${resume._id}`, resume);
      set({ isSaving: false, lastSaved: new Date() });
    } catch (err) {
      set({ isSaving: false });
    }
  },

  loadResume: async (id: string) => {
    try {
      const res = await api.get(`/resumes/${id}`);
      if (res.data.success && res.data.data) {
        set({
          resume: res.data.data,
          selectedTemplate: res.data.data.templateId || 'modern-professional',
        });
      }
    } catch (err) {
      console.error('Failed to load resume:', err);
    }
  },
}));

