import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export class DocumentParserService {
  /**
   * Extract raw text from uploaded PDF or DOCX buffer
   */
  static async extractText(buffer: Buffer, mimetype: string, originalname: string): Promise<string> {
    const isDocx =
      mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mimetype === 'application/msword' ||
      originalname.endsWith('.docx') ||
      originalname.endsWith('.doc');

    if (isDocx) {
      const result = await mammoth.extractRawText({ buffer });
      return result.value.trim();
    } else {
      // Default to PDF parsing
      const pdfData = await pdfParse(buffer);
      return pdfData.text.trim();
    }
  }
}

