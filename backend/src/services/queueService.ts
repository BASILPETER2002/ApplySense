import { processResumeJob } from '../workers/resumeWorker';

// Define queue names
export const RESUME_QUEUE = 'ResumeExtractionQueue';

// For local development, we simulate BullMQ's queue.add by directly executing the worker function asynchronously
export const addResumeJob = async (jobName: string, data: any) => {
  console.log(`[Queue Mock] Added job ${jobName} to in-memory queue.`);
  
  // Fire and forget, simulating background processing
  processResumeJob({ id: Math.random().toString(36).substring(7), data }).catch(console.error);

  return { id: 'mock-job-id' };
};
