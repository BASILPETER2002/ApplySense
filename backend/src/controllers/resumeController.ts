import { Request, Response } from 'express';
import { addResumeJob } from '../services/queueService';
import { io } from '../server';

export const uploadResume = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ message: 'userId is required' });
    }

    const filePath = req.file ? req.file.path : null;

    if (!filePath) {
      return res.status(400).json({ message: 'No resume file uploaded' });
    }

    // Acknowledge upload instantly
    res.status(202).json({ message: 'Resume uploaded, processing started...' });

    // Emit event to frontend
    io.emit(`resume-status-${userId}`, { status: 'Parsing', progress: 10 });

    // Enqueue the async background job
    await addResumeJob('process-resume', {
      userId,
      filePath,
    });

  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
