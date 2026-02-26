import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { uploadResume } from '../controllers/resumeController';

const router = express.Router();

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Ensure unique filenames
    cb(null, `${crypto.randomBytes(8).toString('hex')}-${file.originalname}`);
  }
});

const upload = multer({ storage });

router.post('/upload', upload.single('resume'), uploadResume);

export default router;
