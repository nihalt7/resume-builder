import React from 'react';
import { IResumeData, TemplateId } from '@/types';
import { ModernProfessional } from './ModernProfessional';
import { MinimalATS } from './MinimalATS';
import { Corporate } from './Corporate';
import { Executive } from './Executive';
import { TechDeveloper } from './TechDeveloper';
import { FreshGraduate } from './FreshGraduate';
import { CreativePro } from './CreativePro';
import { SimpleClassic } from './SimpleClassic';

export const TEMPLATE_NAMES: Record<TemplateId, { name: string; tag: string }> = {
  'modern-professional': { name: 'Modern Professional', tag: 'Most Popular' },
  'minimal-ats': { name: 'Minimal ATS', tag: '100% ATS Friendly' },
  'corporate': { name: 'Corporate Clean', tag: 'Enterprise Standard' },
  'executive': { name: 'Executive Suite', tag: 'Leadership & C-Level' },
  'tech-developer': { name: 'Technical Developer', tag: 'Engineers & Tech' },
  'fresh-graduate': { name: 'Fresh Graduate', tag: 'Entry & Internships' },
  'creative-pro': { name: 'Creative Professional', tag: 'Design & Marketing' },
  'simple-classic': { name: 'Simple Classic', tag: 'Academic & Law' },
};

export const TemplateRenderer: React.FC<{ resume: IResumeData }> = ({ resume }) => {
  const templateId = (resume.templateId || 'modern-professional') as TemplateId;

  switch (templateId) {
    case 'minimal-ats':
      return <MinimalATS resume={resume} />;
    case 'corporate':
      return <Corporate resume={resume} />;
    case 'executive':
      return <Executive resume={resume} />;
    case 'tech-developer':
      return <TechDeveloper resume={resume} />;
    case 'fresh-graduate':
      return <FreshGraduate resume={resume} />;
    case 'creative-pro':
      return <CreativePro resume={resume} />;
    case 'simple-classic':
      return <SimpleClassic resume={resume} />;
    case 'modern-professional':
    default:
      return <ModernProfessional resume={resume} />;
  }
};

