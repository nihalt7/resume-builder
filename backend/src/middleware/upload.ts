import multer from 'multer';
import { Request } from 'express';

// Use memory storage to process files directly in-memory
const storage = multer.memoryStorage();

const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedMimes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
  ];

  if (allowedMimes.includes(file.mimetype) || file.originalname.match(/\.(pdf|docx|doc)$/i)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file format. Please upload a PDF or DOCX resume.'));
  }
};

export const uploadResumeFile = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB max
  },
  fileFilter,
});

