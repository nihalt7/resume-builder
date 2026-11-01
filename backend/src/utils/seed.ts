import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from '../config/index.js';
import { User } from '../models/User.js';
import { Resume } from '../models/Resume.js';
import { JobDescription } from '../models/JobDescription.js';
import { ResumePurchase } from '../models/ResumePurchase.js';
import { AdminSetting } from '../models/AdminSetting.js';

export const seedDatabase = async () => {
  try {
    let uri = config.mongoUri;
    if (uri.endsWith('/')) {
      uri = `${uri}craftcv?retryWrites=true&w=majority`;
    }
    await mongoose.connect(uri);
    console.log('[Seeder] Connected to MongoDB for seeding');

    // 1. Seed Admin
    const adminEmail = 'admin@craftcv.io';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash('Admin@123456', salt);
      admin = await User.create({
        name: 'System Administrator',
        email: adminEmail,
        passwordHash: hash,
        role: 'admin',
        isEmailVerified: true,
        credits: 999,
      });
      console.log(`[Seeder] Created Admin: ${adminEmail} / Admin@123456`);
    }

    // 2. Seed Demo User
    const demoEmail = 'candidate@craftcv.io';
    let demoUser = await User.findOne({ email: demoEmail });
    if (!demoUser) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash('Candidate@123', salt);
      demoUser = await User.create({
        name: 'Aarav Sharma',
        email: demoEmail,
        passwordHash: hash,
        role: 'user',
        isEmailVerified: true,
        credits: 50,
      });
      console.log(`[Seeder] Created Demo User: ${demoEmail} / Candidate@123`);
    }

    // 3. Seed Sample Resumes
    const existingResume = await Resume.findOne({ userId: demoUser._id });
    let seededResumeId = existingResume?._id;

    if (!existingResume) {
      const sampleResume = await Resume.create({
        userId: demoUser._id,
        title: 'Full Stack MERN Engineer Resume',
        templateId: 'modern-professional',
        isBaseResume: true,
        personalInfo: {
          fullName: 'Aarav Sharma',
          professionalTitle: 'Senior Full Stack Engineer',
          email: 'aarav.sharma@craftcv.io',
          phone: '+91 98765 43210',
          location: 'Bengaluru, Karnataka, India',
          linkedinUrl: 'https://linkedin.com/in/aarav-sharma-dev',
          githubUrl: 'https://github.com/aaravsharma',
          portfolioUrl: 'https://aaravsharma.dev',
        },
        professionalSummary: {
          headline: 'Senior Full Stack Engineer with 5+ years building scalable SaaS web platforms',
          summary: 'Innovative Full Stack Engineer with 5+ years of hands-on experience designing, developing, and deploying resilient cloud applications using React, Next.js, Node.js, and MongoDB. Proven track record optimizing high-throughput REST APIs and driving 40% performance gains in microservice ecosystems.',
          objective: 'Seeking a Lead Software Engineer role to architect high-performance distributed SaaS applications.',
        },
        workExperience: [
          {
            id: 'exp_1',
            companyName: 'Apex Cloud Systems',
            jobTitle: 'Senior Software Engineer',
            location: 'Bengaluru, India',
            startDate: '2022-03',
            endDate: 'Present',
            isCurrent: true,
            responsibilities: [
              'Architected a real-time analytics pipeline processing 2M+ daily event logs with sub-100ms latency.',
              'Mentored a cross-functional team of 8 junior engineers across code reviews and system design sessions.',
              'Implemented automated CI/CD workflows using GitHub Actions and Docker, reducing release cycle time by 45%.'
            ],
            achievements: [
              'Awarded Engineering Innovator of the Year 2024 for architecting zero-downtime database migration.'
            ],
          },
          {
            id: 'exp_2',
            companyName: 'NexGen Digital Solutions',
            jobTitle: 'Software Developer',
            location: 'Hyderabad, India',
            startDate: '2020-01',
            endDate: '2022-02',
            isCurrent: false,
            responsibilities: [
              'Engineered reusable UI component libraries in React and TypeScript, boosting frontend development velocity by 30%.',
              'Integrated secure payment gateways and OAuth2 social authentications for 150,000+ registered customers.'
            ],
            achievements: [
              'Reduced client bundle footprint by 38% using route-based dynamic code-splitting.'
            ],
          }
        ],
        education: [
          {
            id: 'edu_1',
            institution: 'National Institute of Technology Karnataka (NITK)',
            degree: 'Bachelor of Technology',
            fieldOfStudy: 'Computer Science & Engineering',
            startDate: '2015-08',
            endDate: '2019-05',
            grade: '8.9 / 10 CGPA',
            location: 'Surathkal, India',
          }
        ],
        skills: [
          {
            category: 'Technical Skills',
            items: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas', 'Tailwind CSS', 'Docker', 'AWS', 'RESTful APIs', 'GraphQL', 'Redis', 'Jest'],
          },
          {
            category: 'Architecture & DevOps',
            items: ['Microservices', 'CI/CD Pipelines', 'System Design', 'Git', 'Agile / Scrum', 'Linux Server Management'],
          },
          {
            category: 'Soft Skills',
            items: ['Technical Leadership', 'Cross-Functional Collaboration', 'Problem Solving', 'Mentorship'],
          }
        ],
        projects: [
          {
            id: 'proj_1',
            name: 'CloudMetrics — Distributed Application Monitoring',
            description: 'Open-source distributed APM monitoring tool capturing CPU, memory, and API endpoint latency metrics with live charts.',
            technologies: ['Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'Docker'],
            projectUrl: 'https://cloudmetrics-demo.io',
            githubUrl: 'https://github.com/aaravsharma/cloudmetrics',
          }
        ],
        certifications: [
          {
            id: 'cert_1',
            name: 'AWS Certified Solutions Architect – Associate',
            issuingOrganization: 'Amazon Web Services',
            issueDate: '2023-11',
            credentialUrl: 'https://aws.amazon.com/verification/sample',
          }
        ],
        languages: [
          { language: 'English', proficiency: 'Full Professional' },
          { language: 'Hindi', proficiency: 'Native' },
        ],
        awards: [
          {
            id: 'awd_1',
            title: 'Hackathon Champion',
            issuer: 'National Tech Summit',
            date: '2023',
            description: 'Won 1st prize among 120 teams for building an AI-powered accessibility tool.',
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
      });
      seededResumeId = sampleResume._id;
      console.log('[Seeder] Created Sample Resume for Aarav Sharma');
    }

    // 4. Seed a sample purchase for testing download unlock
    if (seededResumeId) {
      const existingPurchase = await ResumePurchase.findOne({ userId: demoUser._id, resumeId: seededResumeId });
      if (!existingPurchase) {
        await ResumePurchase.create({
          userId: demoUser._id,
          resumeId: seededResumeId,
          razorpayOrderId: 'order_seed_demo_900',
          razorpayPaymentId: 'pay_seed_demo_complete',
          amount: 900, // ₹9.00
          currency: 'INR',
          paymentStatus: 'paid',
          unlockedFormats: ['pdf', 'docx'],
        });
        console.log('[Seeder] Created pre-unlocked ₹9 purchase record for demo resume');
      }
    }

    // 5. Seed Admin Settings
    await AdminSetting.findOneAndUpdate(
      { key: 'pricing_resume_download_inr' },
      { key: 'pricing_resume_download_inr', value: 9, description: 'Price in INR per resume download' },
      { upsert: true }
    );

    console.log('[Seeder] Seeding completed successfully!');
  } catch (err: any) {
    console.error('[Seeder Error]:', err.message);
  } finally {
    await mongoose.disconnect();
  }
};

// Run if executed directly
if (process.argv[1]?.includes('seed')) {
  seedDatabase();
}

