import { io } from '../server';
import { generateEmbedding } from '../services/embeddingService';
import { vectorDb } from '../services/vectorDbService';
import { Resume } from '../models/Resume';
import { CareerDNA } from '../models/CareerDNA';
import { extractStructuredData } from '../services/llmService';
import { analyzeMarketFit } from '../services/marketAnalyzerService';
import { estimateOfferProbability } from '../services/offerProbabilityService';
import { getUserAnalytics } from '../services/analyticsService';
import { extractBehavioralVector } from '../services/behavioralService';
import { calculateAutomationRisk } from '../services/riskEngineService';
import { calculateGrowthVelocity, calculateCareerMomentum } from '../services/simulationService';
import { extractLatentSkills } from '../services/explainabilityService';
import fs from 'fs';
const pdf = require('pdf-parse');

// To simulate work delays
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const processResumeJob = async (job: { id: string, data: any }) => {
  const { userId, filePath } = job.data;
  console.log(`Processing job ${job.id} for user ${userId}`);

  try {
    // Phase 1: Parsing
    io.emit(`resume-status-${userId}`, { status: 'Parsing & PII Removal', progress: 30 });
    
    let textToEmbed = "Fallback text";
    let extractedData = {
      skills: ['React', 'Node.js', 'TypeScript', 'Machine Learning'],
      experienceYears: 4
    };

    if (filePath && fs.existsSync(filePath)) {
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdf(dataBuffer);
      textToEmbed = pdfData.text;
      console.log(`Extracted ${textToEmbed.length} chars from PDF.`);
      
      extractedData = await extractStructuredData(textToEmbed);
    } else {
      await sleep(2000); // fallback simulation mode
    }
    
    const parsedData = { 
      skills: extractedData.skills,
      experienceYears: extractedData.experienceYears,
      rawLength: textToEmbed.length
    };

    // Phase 2: Embedding
    io.emit(`resume-status-${userId}`, { status: 'Generating Embeddings', progress: 60 });
    await sleep(1500); // simulate AI embedding call
    
    // Simulate embedding generation
    const embedding = await generateEmbedding(parsedData.skills.join(', '));

    // Store in general DB
    const newResume = await Resume.create({
      userId,
      parsedData,
      embedding,
      version: 1
    });

    // Store in Vector DB
    await vectorDb.upsert([{ id: newResume._id.toString(), values: embedding }]);

    // Phase 3: Market Analysis
    io.emit(`resume-status-${userId}`, { status: 'Analyzing Market Fit', progress: 90 });
    
    // Compute cosine similarity and extract insights
    const targetRole = "Software Engineer"; // In a real app, this might come from the job payload or user profile
    const marketFitData = await analyzeMarketFit(userId, embedding, targetRole);

    // Call Behavioral AI
    io.emit(`resume-status-${userId}`, { status: 'Computing Behavioral Model', progress: 92 });
    const cognitiveScores = await extractBehavioralVector(textToEmbed);
    
    // Call Risk Engine
    io.emit(`resume-status-${userId}`, { status: 'Assessing Automation Risk', progress: 95 });
    // AI Exposure logic (mock average for SWEs ~0.6)
    const baseAIExposure = 0.6;
    // Human complexity derived from Gemini Behavioral output
    const humanComplexity = (cognitiveScores.systems_thinking + cognitiveScores.innovation_drive) / 2;
    const rawAutomationRisk = calculateAutomationRisk(baseAIExposure, 0.45, humanComplexity);
    
    // Call Simulation Engine
    io.emit(`resume-status-${userId}`, { status: 'Projecting Growth Velocity', progress: 97 });
    const learningRate = 0.7; // Proxy for 'hours per week' commitment
    const skillAdjacency = marketFitData.confidenceScore; // Borrow the market fit density score
    const growthVelocityRaw = calculateGrowthVelocity(learningRate, skillAdjacency, 0.8 /* high market accel */);
    
    // Compute Master Meta Score
    const newMomentum = calculateCareerMomentum(growthVelocityRaw, marketFitData.marketFitPercent, rawAutomationRisk * 100);

    // Offer Prob
    const offerProbability = estimateOfferProbability(
      marketFitData.confidenceScore,
      0.85, 
      0.80, 
      0.75  
    );

    // Latent Skills
    const latentSkills = extractLatentSkills(parsedData.skills);

    // Persist new v2.0 CareerDNA Node
    await CareerDNA.create({
      userId,
      skillVector: embedding,
      confidenceScore: marketFitData.confidenceScore,
      momentumIndex: newMomentum,
      cognitiveScores,
      riskIndex: rawAutomationRisk * 100,
      growthVelocity: growthVelocityRaw,
      automationExposure: baseAIExposure * 100,
      historicalSnapshots: [{
          date: new Date(),
          riskIndex: rawAutomationRisk * 100,
          growthVelocity: growthVelocityRaw,
          alignmentScore: marketFitData.marketFitPercent
      }],
      marketReferenceVersion: '2026-Q1'
    });

    // Phase 4: Complete
    io.emit(`resume-status-${userId}`, { 
      status: 'Analysis Complete', 
      progress: 100,
      marketFitPercent: marketFitData.marketFitPercent,
      extractedSkills: parsedData.skills,
      offerProbability,
      momentumIndex: newMomentum,
      latentSkills,
      cognitiveScores,
      growthVelocity: growthVelocityRaw,
      automationRiskPercentage: Math.round(rawAutomationRisk * 100)
    });
    console.log(`Job ${job.id} completed. Momentum: ${newMomentum.toFixed(2)} / Risk: ${Math.round(rawAutomationRisk * 100)}%`);
  } catch (err: any) {
    console.error(`${job.id} has failed with ${err.message}`);
    io.emit(`resume-status-${userId}`, { status: 'Error', progress: 0, error: err.message });
  }
};
