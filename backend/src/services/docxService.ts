import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { IResumeData } from '../types/index.js';

export class DOCXService {
  /**
   * Generate Microsoft Word .docx buffer for a given Resume data
   */
  static async generateResumeDOCX(resume: IResumeData): Promise<Buffer> {
    const children: Paragraph[] = [];

    // Header: Candidate Name
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        heading: HeadingLevel.TITLE,
        children: [
          new TextRun({
            text: resume.personalInfo.fullName || 'Candidate Name',
            bold: true,
            size: 32, // 16pt
            color: '1E3A8A',
          }),
        ],
      })
    );

    // Subtitle / Headline
    if (resume.personalInfo.professionalTitle) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: resume.personalInfo.professionalTitle,
              bold: true,
              size: 24, // 12pt
              color: '2563EB',
            }),
          ],
        })
      );
    }

    // Contact Info Line
    const contactParts = [
      resume.personalInfo.email,
      resume.personalInfo.phone,
      resume.personalInfo.location,
      resume.personalInfo.linkedinUrl,
      resume.personalInfo.githubUrl,
    ].filter(Boolean);

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: contactParts.join('  |  '),
            size: 18, // 9pt
            color: '64748B',
          }),
        ],
      })
    );

    const addSectionHeader = (title: string) => {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
          border: {
            bottom: {
              color: 'CBD5E1',
              space: 4,
              style: BorderStyle.SINGLE,
              size: 6,
            },
          },
          children: [
            new TextRun({
              text: title.toUpperCase(),
              bold: true,
              size: 22, // 11pt
              color: '1E3A8A',
            }),
          ],
        })
      );
    };

    // Summary
    if (resume.professionalSummary?.summary) {
      addSectionHeader('Professional Summary');
      children.push(
        new Paragraph({
          spacing: { after: 160 },
          children: [
            new TextRun({
              text: resume.professionalSummary.summary,
              size: 20, // 10pt
              color: '1E293B',
            }),
          ],
        })
      );
    }

    // Work Experience
    if (resume.workExperience && resume.workExperience.length > 0) {
      addSectionHeader('Work Experience');
      resume.workExperience.forEach(exp => {
        children.push(
          new Paragraph({
            spacing: { before: 120, after: 40 },
            children: [
              new TextRun({
                text: `${exp.jobTitle} — ${exp.companyName}`,
                bold: true,
                size: 20,
                color: '0F172A',
              }),
              new TextRun({
                text: `  (${exp.startDate} - ${exp.isCurrent ? 'Present' : exp.endDate}${exp.location ? ` | ${exp.location}` : ''})`,
                italics: true,
                size: 18,
                color: '64748B',
              }),
            ],
          })
        );

        exp.responsibilities.forEach(resp => {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: resp,
                  size: 19,
                  color: '334155',
                }),
              ],
            })
          );
        });

        if (exp.achievements) {
          exp.achievements.forEach(ach => {
            children.push(
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: `Key Achievement: ${ach}`,
                    bold: true,
                    size: 19,
                    color: '1E3A8A',
                  }),
                ],
              })
            );
          });
        }
      });
    }

    // Education
    if (resume.education && resume.education.length > 0) {
      addSectionHeader('Education');
      resume.education.forEach(edu => {
        children.push(
          new Paragraph({
            spacing: { before: 100, after: 40 },
            children: [
              new TextRun({
                text: `${edu.degree}${edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}`,
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: `  |  ${edu.institution} (${edu.endDate}${edu.grade ? `, Grade: ${edu.grade}` : ''})`,
                size: 19,
                color: '475569',
              }),
            ],
          })
        );
      });
    }

    // Skills
    if (resume.skills && resume.skills.length > 0) {
      addSectionHeader('Skills & Competencies');
      resume.skills.forEach(skillGrp => {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: `${skillGrp.category}: `,
                bold: true,
                size: 20,
                color: '1E293B',
              }),
              new TextRun({
                text: skillGrp.items.join(', '),
                size: 19,
                color: '475569',
              }),
            ],
          })
        );
      });
    }

    // Projects
    if (resume.projects && resume.projects.length > 0) {
      addSectionHeader('Projects');
      resume.projects.forEach(proj => {
        children.push(
          new Paragraph({
            spacing: { before: 100, after: 40 },
            children: [
              new TextRun({
                text: proj.name,
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: proj.technologies?.length ? ` [${proj.technologies.join(', ')}]` : '',
                italics: true,
                size: 18,
                color: '64748B',
              }),
            ],
          })
        );
        if (proj.description) {
          children.push(
            new Paragraph({
              spacing: { after: 80 },
              children: [
                new TextRun({
                  text: proj.description,
                  size: 19,
                  color: '334155',
                }),
              ],
            })
          );
        }
      });
    }

    // Certifications
    if (resume.certifications && resume.certifications.length > 0) {
      addSectionHeader('Certifications');
      resume.certifications.forEach(cert => {
        children.push(
          new Paragraph({
            spacing: { after: 60 },
            bullet: { level: 0 },
            children: [
              new TextRun({
                text: `${cert.name} — `,
                bold: true,
                size: 19,
              }),
              new TextRun({
                text: `${cert.issuingOrganization} (${cert.issueDate})`,
                size: 19,
                color: '475569',
              }),
            ],
          })
        );
      });
    }

    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              margin: {
                top: 720, // 0.5 inch
                right: 720,
                bottom: 720,
                left: 720,
              },
            },
          },
          children,
        },
      ],
    });

    return Packer.toBuffer(doc);
  }
}

