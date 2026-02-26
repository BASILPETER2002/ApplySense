import express from 'express';
import corsMiddleware from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import resumeRoutes from './routes/resumeRoutes';
import chatRoutes from './routes/chatRoutes';

dotenv.config();

const app = express();

app.use(corsMiddleware());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/chat', chatRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'ApplySense Backend is running' });
});

export default app;
