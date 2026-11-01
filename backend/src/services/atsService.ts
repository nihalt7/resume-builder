import { IResumeData, IATSReport } from '../types/index.js';

interface ATSInput {
  resume: IResumeData;
  jobDescription: {
    title: string;
    company?: string;
    rawText: string;
    technicalSkills?: string[];
    softSkills?: string[];
    requiredExperience?: string;
    requiredQualifications?: string[];
    importantKeywords?: string[];
  };
}

export class ATSService {
  /**
   * Deterministic weighted ATS scoring algorithm
   * Same inputs strictly produce identical scores.
   */
  static calculateATSScore(input: ATSInput): Omit<IATSReport, '_id' | 'userId' | 'resumeId' | 'createdAt'> {
    const { resume, jobDescription } = input;
    const jdText = (jobDescription.rawText || '').toLowerCase();
    const resumeText = this.serializeResumeToText(resume).toLowerCase();

    // 1. Required Keyword Matching (Weight: 40 points)
    const keywordsToTest = (
      jobDescription.importantKeywords && jobDescription.importantKeywords.length > 0
        ? jobDescription.importantKeywords
        : this.extractImportantKeywords(jobDescription.rawText)
    ).map(k => k.trim());

    const matchedKeywords: string[] = [];
    const missingKeywords: string[] = [];
    const partiallyMatchedKeywords: string[] = [];

    keywordsToTest.forEach(kw => {
      const lowerKw = kw.toLowerCase();
      // exact boundary check
      const regexExact = new RegExp(`\\b${this.escapeRegex(lowerKw)}\\b`, 'i');
      if (regexExact.test(resumeText)) {
        matchedKeywords.push(kw);
      } else {
        // partial check (e.g. "React" in "React.js" or "Cloud" in "Cloud Computing")
        const tokens = lowerKw.split(/\s+/).filter(t => t.length > 3);
        const hasPartial = tokens.some(t => resumeText.includes(t));
        if (hasPartial) {
          partiallyMatchedKeywords.push(kw);
        } else {
          missingKeywords.push(kw);
        }
      }
    });

    const totalKeywords = keywordsToTest.length || 1;
    const keywordMatchRatio =
      (matchedKeywords.length * 1.0 + partiallyMatchedKeywords.length * 0.4) / totalKeywords;
    const keywordMatchScore = Math.min(40, Math.round(keywordMatchRatio * 40));

    // 2. Skills Matching (Weight: 25 points)
    const jdSkills = [
      ...(jobDescription.technicalSkills || []),
      ...(jobDescription.softSkills || []),
    ];
    const userSkills = resume.skills.flatMap(s => s.items).map(s => s.trim().toLowerCase());

    const matchedSkills: string[] = [];
    const missingSkills: string[] = [];

    jdSkills.forEach(skill => {
      const lowerSkill = skill.toLowerCase();
      if (userSkills.some(us => us === lowerSkill || us.includes(lowerSkill) || lowerSkill.includes(us))) {
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    });

    const totalSkills = jdSkills.length || 1;
    const skillsRatio = matchedSkills.length / totalSkills;
    const skillsMatchScore = Math.min(25, Math.round(skillsRatio * 25));

    // 3. Experience Relevance (Weight: 15 points)
    let experienceScore = 10; // baseline
    const requiredYears = this.parseYears(jobDescription.requiredExperience || jdText);
    const resumeYears = this.calculateResumeTotalYears(resume);

    if (resumeYears >= requiredYears && requiredYears > 0) {
      experienceScore = 15;
    } else if (resumeYears >= requiredYears * 0.7) {
      experienceScore = 12;
    } else if (resumeYears > 0) {
      experienceScore = 8;
    } else {
      experienceScore = 5;
    }

    // 4. Education Matching (Weight: 10 points)
    let educationScore = 8;
    const degrees = resume.education.map(e => e.degree.toLowerCase()).join(' ');
    const hasDegree = /bachelor|b\.tech|b\.e|master|m\.tech|msc|mba|phd/i.test(degrees);
    const jdRequiresDegree = /bachelor|master|degree|b\.tech/i.test(jdText);

    if (jdRequiresDegree && hasDegree) {
      educationScore = 10;
    } else if (hasDegree) {
      educationScore = 9;
    } else {
      educationScore = 6;
    }

    // 5. Job Title Alignment (Weight: 10 points)
    let roleAlignmentScore = 5;
    const targetTitle = (jobDescription.title || '').toLowerCase().trim();
    const candidateHeadline = (resume.personalInfo.professionalTitle || '').toLowerCase();
    const previousJobTitles = resume.workExperience.map(w => w.jobTitle.toLowerCase()).join(' ');

    if (targetTitle && candidateHeadline.includes(targetTitle)) {
      roleAlignmentScore = 10;
    } else if (targetTitle && previousJobTitles.includes(targetTitle)) {
      roleAlignmentScore = 8;
    } else {
      // Partial token overlap
      const targetTokens = targetTitle.split(/\s+/).filter(t => t.length > 2);
      const matchingTokens = targetTokens.filter(t => candidateHeadline.includes(t) || previousJobTitles.includes(t));
      if (matchingTokens.length > 0) {
        roleAlignmentScore = Math.min(7, 4 + matchingTokens.length * 2);
      }
    }

    const overallScore = Math.min(
      100,
      keywordMatchScore + skillsMatchScore + experienceScore + educationScore + roleAlignmentScore
    );

    // Actionable improvement suggestions
    const improvementSuggestions: string[] = [];
    if (missingKeywords.length > 0) {
      improvementSuggestions.push(
        `Incorporate critical missing keywords in your experience or project bullets: ${missingKeywords.slice(0, 5).join(', ')}.`
      );
    }
    if (missingSkills.length > 0) {
      improvementSuggestions.push(
        `Highlight transferable competencies or study background matching: ${missingSkills.slice(0, 4).join(', ')}.`
      );
    }
    if (roleAlignmentScore < 8) {
      improvementSuggestions.push(
        `Align your professional headline closer to "${jobDescription.title}" to pass initial recruiter title filters.`
      );
    }
    if (experienceScore < 12) {
      improvementSuggestions.push(
        `Clearly state the duration and scope of past roles to demonstrate alignment with the required experience (${jobDescription.requiredExperience || '3+ years'}).`
      );
    }
    if (improvementSuggestions.length === 0) {
      improvementSuggestions.push(
        'Outstanding ATS alignment! Your resume thoroughly covers required competencies, title matching, and keyword metrics.'
      );
    }

    return {
      overallScore,
      breakdown: {
        keywordMatchScore,
        skillsMatchScore,
        experienceScore,
        educationScore,
        roleAlignmentScore,
      },
      matchedKeywords,
      missingKeywords,
      partiallyMatchedKeywords,
      skillsGaps: missingSkills,
      improvementSuggestions,
    };
  }

  private static serializeResumeToText(resume: IResumeData): string {
    const parts = [
      resume.personalInfo.fullName,
      resume.personalInfo.professionalTitle,
      resume.professionalSummary.headline,
      resume.professionalSummary.summary,
      ...resume.workExperience.map(w => `${w.companyName} ${w.jobTitle} ${w.responsibilities.join(' ')} ${(w.achievements || []).join(' ')}`),
      ...resume.education.map(e => `${e.institution} ${e.degree} ${e.fieldOfStudy}`),
      ...resume.skills.flatMap(s => s.items),
      ...resume.projects.map(p => `${p.name} ${p.description} ${p.technologies.join(' ')}`),
      ...resume.certifications.map(c => `${c.name} ${c.issuingOrganization}`),
    ];
    return parts.join(' ');
  }

  private static extractImportantKeywords(text: string): string[] {
    const defaultKeywords = [
      'React', 'TypeScript', 'Node.js', 'Next.js', 'Docker', 'AWS', 'REST API',
      'Git', 'CI/CD', 'Agile', 'Microservices', 'SQL', 'MongoDB', 'Performance',
      'Team Leadership', 'Architecture'
    ];
    const found = defaultKeywords.filter(k => new RegExp(`\\b${this.escapeRegex(k)}\\b`, 'i').test(text));
    return found.length > 0 ? found : defaultKeywords.slice(0, 8);
  }

  private static parseYears(str: string): number {
    const match = str.match(/(\d+)(?:\+)?\s*(?:to\s*(\d+)\s*)?years?/i);
    if (match) {
      return parseInt(match[1], 10);
    }
    return 3; // sensible default
  }

  private static calculateResumeTotalYears(resume: IResumeData): number {
    let totalYears = 0;
    resume.workExperience.forEach(exp => {
      const startYear = parseInt(exp.startDate.slice(0, 4), 10);
      let endYear = parseInt(exp.endDate.slice(0, 4), 10);
      if (isNaN(endYear) || exp.isCurrent) {
        endYear = new Date().getFullYear();
      }
      if (!isNaN(startYear) && endYear >= startYear) {
        totalYears += Math.max(1, endYear - startYear);
      } else {
        totalYears += 1;
      }
    });
    return Math.max(1, totalYears);
  }

  private static escapeRegex(str: string): string {
    return str.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
  }
}

