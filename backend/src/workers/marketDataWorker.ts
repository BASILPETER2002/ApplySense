// backend/src/workers/marketDataWorker.ts

import { MarketSnapshot } from '../models/MarketSnapshot';
import { generateEmbedding } from '../services/embeddingService';

/**
 * Simulates a cron-job style background worker that runs periodically (e.g., weekly)
 * to ingest fresh market intelligence reports, generating new versioned centroid vectors.
 */
export const runMarketDataIngestion = async (versionLabel: string) => {
    console.log(`[MarketDataWorker] Starting ingestion for version: ${versionLabel}`);

    try {
        const rolesToUpdate = [
            {
                role: 'Software Engineer',
                skills: 'React, Node.js, TypeScript, Distributed Systems, AWS',
                avgSalary: 145000,
                automationRisk: 0.45,
                growthRate: 1.15
            },
            {
                role: 'AI Systems Engineer',
                skills: 'Python, PyTorch, LLMs, Vector Databases, MLOps',
                avgSalary: 185000,
                automationRisk: 0.15,
                growthRate: 2.45
            },
            {
                role: 'Product Manager',
                skills: 'Agile, Strategy, User Research, Data Analytics, Jira',
                avgSalary: 155000,
                automationRisk: 0.35,
                growthRate: 1.05
            }
        ];

        for (const target of rolesToUpdate) {
            console.log(`[MarketDataWorker] Generating embedding for ${target.role}...`);
            const embedding = await generateEmbedding(target.skills);
            
            await MarketSnapshot.create({
                role: target.role,
                centroidVector: embedding,
                avgSalary: target.avgSalary,
                automationRisk: target.automationRisk,
                growthRate: target.growthRate,
                marketVersion: versionLabel,
                skillFrequencyMap: {
                    'Python': 0.8,
                    'React': 0.6
                } // Mock frequencies
            });
            console.log(`[MarketDataWorker] Persisted updated centroid for ${target.role} [${versionLabel}]`);
        }

        console.log(`[MarketDataWorker] Ingestion pipeline complete for ${versionLabel}`);
    } catch (err) {
        console.error('[MarketDataWorker] Ingestion failed:', err);
    }
};

// In a real production setup, this would be wired to BullMQ and trigger on a CRON schedule
// such as: cron('0 0 * * 0', runMarketDataIngestion)
